export default function ActivityCard() {

const activity = [

"User Login",

"Image Uploaded",

"Prediction Completed",

"History Saved",

];

return(

<div className="rounded-3xl border border-white/5 bg-white/5 backdrop-blur-xl p-6">

<h2 className="text-2xl font-bold">

Recent Activity

</h2>

<div className="mt-6 space-y-4">

{activity.map((item,index)=>(

<div
key={index}
className="flex items-center gap-4"
>

<div className="h-3 w-3 rounded-full bg-orange-500"/>

<p className="text-slate-300">

{item}

</p>

</div>

))}

</div>

</div>

)

}