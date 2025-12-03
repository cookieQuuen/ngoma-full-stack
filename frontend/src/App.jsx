import React from 'react'
import Notes from './components/Notes'
import Members from './components/Members'
import Announcements from './components/Announcements'
import Timetable from './components/Timetable'
import Gallery from './components/Gallery'
import Login from './components/Login'


export default function App(){
return (
<div className="max-w-6xl mx-auto p-4">
<header className="bg-indigo-700 text-white p-4 rounded-md mb-4">
<h1 className="text-xl font-bold">NGOMA College — IT Class Portal</h1>
</header>
<div className="grid md:grid-cols-3 gap-4">
<div className="md:col-span-2 space-y-4">
<Notes />
<Announcements />
<Timetable />
<Gallery />
</div>
<aside className="space-y-4">
<Login />
<Members />
</aside>
</div>
</div>
)
}