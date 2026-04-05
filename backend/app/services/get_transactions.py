from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.transaction import Transaction as TransactionModel
from app.schemas.transaction import Transaction


class GetTransactions:
    def __init__(self, db: AsyncSession):
        self.db = db

    async def execute(self) -> list[Transaction]:
        result = await self.db.execute(select(TransactionModel))
        rows = result.scalars().all()
        return [Transaction.model_validate(r) for r in rows]
