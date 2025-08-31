
import { useEffect, useState } from 'react'
import './App.css'
import Auth from './components/Auth'
import {db , auth , storage} from "./config/Firebase"
import {getDocs , collection , addDoc , deleteDoc , doc , updateDoc} from "firebase/firestore"
import { ref , uploadBytes} from 'firebase/storage'


function App() {
  const [movieList , setMovieList] = useState([])

  const [newMovieTitle , setNewMovieTitle] = useState("")
  const [newReleaseDate , setNewReleaseDate] = useState(0)
  const [IsNewMovieOscar , setIsNewMovieOscar ] = useState(false)

  const [updatedTitle , setUpdatedTitle] = useState()

  const [fileUpload , setFileUpload] = useState(null)

  const moviesCollectionRef = collection(db , "movies")

   const onSubmitMovie = async ()=>{
    try{
      await addDoc(moviesCollectionRef , 
      {  
        title: newMovieTitle , 
        releaseDate:newReleaseDate , 
        recievedAnOscar: IsNewMovieOscar ,
        userId: auth?.currentUser?.uid
      })
    }catch(error){
      console.error(error)
    }
  }


  const deleteMovie = async (id)=>{
    const movieDoc = doc(db , "movies" , id)
    await deleteDoc(movieDoc)
  }

  const updateMovieTitle = async (id)=>{
    const movieDoc = doc(db , "movies" , id)
    await updateDoc(movieDoc , {title: updatedTitle})
  }

    

  useEffect(()=>{
    const getMovieList = async ()=>{
      try{
         const data = await getDocs(moviesCollectionRef);
         const filterdData = data.docs.map((doc)=>({...doc.data() , id: doc.id}))
         setMovieList(filterdData)
         await getMovieList();
      }catch(error){
        console.error(error)
      }
     
    }
    getMovieList()
  },[ ])


  const uploadFile = async ()=>{
    if(!fileUpload) return;
    const filesFolderRef = ref(storage , `projectFiles/${fileUpload.name}`)
    try{
      await uploadBytes(filesFolderRef , fileUpload)
    }catch(error){
      console.error(error)
    }
  }

 
  return (
   <div className='App'>
    <Auth />

    <div>
      <input onChange={(e)=> setNewMovieTitle(e.target.value)} type='text' placeholder='movie title...' className='border-gray-400 border-[1px] outline-none px-2 py-2 rounded-md'/>
      <input onChange={(e)=> setNewReleaseDate(e.target.value)} type='number' placeholder='release date...' className='border-gray-400 border-[1px] outline-none px-2 py-2 rounded-md'/>
      <input type='checkbox' checked={IsNewMovieOscar} onChange={(e)=>setIsNewMovieOscar(e.target.checked)}/>
      <label>Recieved an Oscar</label>
      <button  onClick={onSubmitMovie} className='cursor-pointer border-gray-400 border-[1px] px-4 py-2 rounded-md'>Submit Movie</button>
    </div>

    <div>
      {movieList.map((movie)=>(
        <div>
          <h1 className={`${movie.recievedAnOscar ? "text-green-500" : "text-red-500"}`}>{movie.title}</h1>
          <p>{movie.releaseDate}</p>

          <button onClick={()=> deleteMovie(movie.id)} className='cursor-pointer border-gray-400 border-[1px] px-4 py-2 rounded-md'>Delete Movie</button>

          <input onChange={(e)=> setUpdatedTitle(e.target.value)} placeholder='new title ...' className='border-gray-400 border-[1px] outline-none px-2 py-2 rounded-md'/>

          <button onClick={()=>updateMovieTitle(movie.id)} className='border-gray-400 border-[1px] outline-none px-2 py-2 rounded-md'>Update Title</button>
        </div>
      ))}
    </div>

    <div>
      <input type='file' onChange={(e)=> setFileUpload(e.target.files[0])} className='border-gray-400 border-[1px] outline-none px-2 py-2 rounded-md'/>
      <button onClick={uploadFile} className='border-gray-400 border-[1px] outline-none px-2 py-2 rounded-md'>Upload File</button>
    </div>
   </div>
  )
}

export default App
