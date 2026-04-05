from sqlalchemy.ext.asyncio import AsyncSession

from app.models.transaction import Transaction
from app.schemas.transaction import TransactionCreate


class CreateTransaction:
    def __init__(self, db: AsyncSession):
        self.db = db

    async def execute(self, transaction: TransactionCreate) -> TransactionCreate:
        db_transaction = Transaction(**transaction.model_dump())
        self.db.add(db_transaction)
        await self.db.commit()
        return transaction
