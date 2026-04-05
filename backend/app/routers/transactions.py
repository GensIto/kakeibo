from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession

from app.dependencies import get_db
from app.schemas.transaction import TransactionCreate
from app.services.create_transaction import CreateTransaction
from app.services.get_transaction import GetTransaction
from app.services.get_transactions import GetTransactions

router = APIRouter()


@router.get('/transactions')
async def get_transactions(db: AsyncSession = Depends(get_db)):
    return await GetTransactions(db).execute()


@router.get('/transactions/{transaction_id}')
async def get_transaction(transaction_id: int, db: AsyncSession = Depends(get_db)):
    transaction = await GetTransaction(db).execute(transaction_id)
    if transaction is None:
        raise HTTPException(status_code=404, detail='Transaction not found')
    return transaction


@router.post('/transactions')
async def create_transaction(
    transaction: TransactionCreate, db: AsyncSession = Depends(get_db)
):
    created_transaction = await CreateTransaction(db).execute(transaction)
    return created_transaction.model_dump()
