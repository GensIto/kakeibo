 "use client";
 
 import { useActionState } from "react";
 import type { CreateTransactionActionState } from "./actions";
 import { createTransaction } from "./actions";
 
 const initialState: CreateTransactionActionState | null = null;
 
 export function TransactionForm() {
   const [state, formAction, isPending] = useActionState(createTransaction, initialState);
 
   return (
     <div className="w-full">
       <form action={formAction} className="space-y-6">
         <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
           <label className="form-control w-full">
             <div className="label">
               <span className="label-text">種別</span>
             </div>
             <select name="type" className="select select-bordered w-full" defaultValue="deposit">
               <option value="deposit">入金</option>
               <option value="withdraw">出金</option>
             </select>
           </label>
 
           <label className="form-control w-full">
             <div className="label">
               <span className="label-text">金額</span>
             </div>
             <input
               name="amount"
               type="number"
               min={1}
               step={1}
               inputMode="numeric"
               className="input input-bordered w-full"
               placeholder="例: 1200"
               required
             />
           </label>
 
           <label className="form-control w-full">
             <div className="label">
               <span className="label-text">日付</span>
             </div>
             <input name="date" type="date" className="input input-bordered w-full" required />
           </label>
 
           <label className="form-control w-full sm:col-span-2">
             <div className="label">
               <span className="label-text">メモ</span>
             </div>
             <input
               name="memo"
               type="text"
               className="input input-bordered w-full"
               placeholder="例: 昼食代"
             />
           </label>
         </div>
 
         <button type="submit" className="btn btn-primary w-full" disabled={isPending}>
           {isPending ? "送信中..." : "登録（mock）"}
         </button>
       </form>
 
       <div className="mt-6">
         {state?.ok === false && (
           <div role="alert" className="alert alert-error">
             <span>{state.error}</span>
           </div>
         )}
 
         {state?.ok === true && (
           <div className="space-y-3">
             <div role="alert" className="alert alert-success">
               <span>登録しました（mock）</span>
             </div>
             <div className="rounded-xl border border-zinc-200 bg-white p-4 text-sm text-zinc-800 dark:border-zinc-800 dark:bg-black dark:text-zinc-100">
               <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                 <div>
                   <div className="text-zinc-500">ID</div>
                   <div className="font-mono break-all">{state.transaction.id}</div>
                 </div>
                 <div>
                   <div className="text-zinc-500">種別</div>
                   <div>{state.transaction.type === "deposit" ? "入金" : "出金"}</div>
                 </div>
                 <div>
                   <div className="text-zinc-500">金額</div>
                   <div>{state.transaction.amount.toLocaleString()} 円</div>
                 </div>
                 <div>
                   <div className="text-zinc-500">日付</div>
                   <div>{state.transaction.date}</div>
                 </div>
                 <div className="sm:col-span-2">
                   <div className="text-zinc-500">メモ</div>
                   <div className="break-words">{state.transaction.memo || "-"}</div>
                 </div>
               </div>
             </div>
           </div>
         )}
       </div>
     </div>
   );
 }
 
