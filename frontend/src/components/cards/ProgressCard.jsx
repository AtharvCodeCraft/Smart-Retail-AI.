export default function ProgressCard(){

return(

<div
className="
mt-8
rounded-3xl
bg-white/5
border
border-white/5
p-6
backdrop-blur-xl
"
>

<h2
className="text-2xl font-bold"
>

Project Progress

</h2>

<div
className="mt-6"
>

<div
className="flex justify-between"
>

<span>Frontend</span>

<span>45%</span>

</div>

<div
className="mt-3 h-3 rounded-full bg-slate-800"
>

<div
className="h-full w-[45%] rounded-full bg-gradient-to-r from-orange-500 to-amber-500"
/>

</div>

</div>

</div>

)

}