from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional, Dict
from datetime import datetime
import hashlib
import json

app = FastAPI(title="SwiftVault Security Engine", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000", "http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

class FamilyMember(BaseModel):
    member_id: str
    name: str
    role: str
    public_key: str
    is_active: bool

class Transaction(BaseModel):
    tx_id: str
    from_address: str
    to_address: str
    amount: float
    symbol: str
    required_signatures: int
    collected_signatures: List[str]
    status: str
    created_at: str

class MultiSigWallet:
    def __init__(self):
        self.vaults = {}
        self.members = {}
        self.transactions = {}
        
    def create_vault(self, vault_id: str, members: List[str], required_signatures: int):
        self.vaults[vault_id] = {
            "members": members,
            "required_signatures": required_signatures,
            "balance": 0,
            "created_at": datetime.now().isoformat()
        }
        return vault_id
    
    def add_member(self, member: FamilyMember):
        self.members[member.member_id] = member.dict()
        return member.member_id
    
    def create_transaction(self, tx: Transaction) -> str:
        tx_hash = hashlib.sha256(
            f"{tx.from_address}{tx.to_address}{tx.amount}{tx.symbol}{datetime.now().isoformat()}".encode()
        ).hexdigest()
        
        tx.tx_id = tx_hash
        if not 1 <= tx.required_signatures <= sum(1 for member in self.members.values() if member["is_active"]):
            raise HTTPException(status_code=422, detail="Invalid mock approval threshold")
        tx.collected_signatures = []
        tx.status = "pending"
        tx.created_at = datetime.now().isoformat()
        self.transactions[tx_hash] = tx.dict()
        
        return tx_hash
    
    def sign_transaction(self, tx_id: str, member_id: str, signature: str) -> bool:
        if tx_id not in self.transactions:
            raise HTTPException(status_code=404, detail="Transaction not found")
        
        tx = self.transactions[tx_id]
        if member_id not in self.members or not self.members[member_id]["is_active"]:
            raise HTTPException(status_code=403, detail="Unknown or inactive mock member")
        if tx["status"] == "confirmed":
            raise HTTPException(status_code=409, detail="Mock transaction already confirmed")
        # This is a mock approval count, not cryptographic verification.
        if member_id not in tx["collected_signatures"]:
            tx["collected_signatures"].append(member_id)
        
        if len(tx["collected_signatures"]) >= tx["required_signatures"]:
            tx["status"] = "ready_to_execute"
        
        return True
    
    def execute_transaction(self, tx_id: str) -> bool:
        if tx_id not in self.transactions:
            raise HTTPException(status_code=404, detail="Transaction not found")
        
        tx = self.transactions[tx_id]
        if tx["status"] != "ready_to_execute":
            raise HTTPException(status_code=400, detail="Transaction not ready")
        
        tx["status"] = "confirmed"
        tx["executed_at"] = datetime.now().isoformat()
        
        return True

multi_sig_engine = MultiSigWallet()

@app.on_event("startup")
async def startup_event():
    multi_sig_engine.add_member(FamilyMember(
        member_id="M001",
        name="Father",
        role="Admin",
        public_key="0x1234...5678",
        is_active=True
    ))
    multi_sig_engine.add_member(FamilyMember(
        member_id="M002",
        name="Mother",
        role="Admin",
        public_key="0xabcd...efgh",
        is_active=True
    ))
    multi_sig_engine.add_member(FamilyMember(
        member_id="M003",
        name="Son",
        role="Member",
        public_key="0x9876...5432",
        is_active=True
    ))
    multi_sig_engine.add_member(FamilyMember(
        member_id="M004",
        name="Daughter",
        role="Member",
        public_key="0xfedc...ba98",
        is_active=True
    ))

@app.get("/")
async def root():
    return {
        "name": "SwiftVault Security Engine",
        "version": "1.0.0",
        "status": "operational",
        "description": "Multi-signature crypto asset management for families"
    }

@app.get("/health")
async def health_check():
    return {"status": "healthy", "timestamp": datetime.now().isoformat()}

@app.post("/member/add")
async def add_member(member: FamilyMember):
    member_id = multi_sig_engine.add_member(member)
    return {"member_id": member_id, "status": "added"}

@app.get("/members")
async def get_members():
    return {"members": list(multi_sig_engine.members.values())}

@app.post("/transaction/create")
async def create_transaction(tx: Transaction):
    tx_id = multi_sig_engine.create_transaction(tx)
    return {"tx_id": tx_id, "status": "pending"}

@app.post("/transaction/{tx_id}/sign")
async def sign_transaction(tx_id: str, member_id: str, signature: str):
    success = multi_sig_engine.sign_transaction(tx_id, member_id, signature)
    return {"status": "signed", "signatures": len(multi_sig_engine.transactions[tx_id]["collected_signatures"])}

@app.post("/transaction/{tx_id}/execute")
async def execute_transaction(tx_id: str):
    success = multi_sig_engine.execute_transaction(tx_id)
    return {"status": "executed"}

@app.get("/transactions")
async def get_transactions():
    return {"transactions": list(multi_sig_engine.transactions.values())}

@app.get("/transaction/{tx_id}")
async def get_transaction(tx_id: str):
    if tx_id not in multi_sig_engine.transactions:
        raise HTTPException(status_code=404, detail="Transaction not found")
    return multi_sig_engine.transactions[tx_id]

@app.get("/metrics")
async def get_metrics():
    total_balance = 49780
    pending_txs = sum(1 for tx in multi_sig_engine.transactions.values() if tx["status"] == "pending")
    
    return {
        "total_members": len(multi_sig_engine.members),
        "total_balance_usd": total_balance,
        "pending_transactions": pending_txs,
        "confirmed_transactions": sum(1 for tx in multi_sig_engine.transactions.values() if tx["status"] == "confirmed"),
        "required_signatures": 3
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8007)
