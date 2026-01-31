export default function SOS() {
const sendSOS = () => {
alert('🚨 SOS Sent with Location!')
}


return (
<div className="h-[80vh] flex flex-col items-center justify-center">
<h1 className="text-3xl mb-6 sosstyle">Emergency SOS</h1>
<button onClick={sendSOS} className="bg-red-600 text-white px-10 py-6 rounded-full text-xl">
SEND SOS
</button>
</div>
)
}