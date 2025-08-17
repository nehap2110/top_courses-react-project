
import './App.css'
import Navbar from './components/Navbar'
import Filter from './components/Filter'
import Cards from './components/Cards'
import Spinner from './components/Spinner'
import {apiurl,filterdata} from './data'
import { useEffect,useState } from 'react'
import { toast } from 'react-toastify'

function App() {
  const [courses,setcourses] = useState(null);
  const [loader,setloader] = useState(true);
  const [category ,setcategory] = useState(filterdata[0].title)

  //variation -2 execute only at first render

    async function fetchdata(){
      setloader(true);
      try {
        const res = await fetch(apiurl);
        const output =  await res.json();
        
        //store data in variable
        setcourses(output.data)
        console.log(courses);

      } catch (error) {
        toast.error("something went wrong");
        console.log("data not found");
      }
      setloader(false);
    }

    useEffect(()=>{
      fetchdata();
    },[])


  return (
    <div className='min-h-screen flex flex-col bg-gray-900 '>
      <div>
        <Navbar/>
      </div>
      <div className='bg-gray-900 '>
         <div>
        <Filter filterdata =  {filterdata}
                category = {category}
                setcategory = {setcategory}
        />
      </div>

       <div className='w-11/12 max-w-[1200px] mx-auto flex flex-wrap justify-center items-center min-h-[50vh]'>
          {loader ? (<Spinner/>):(<Cards courses = {courses} category = {category}/>)}
       </div>

      </div>
    
    </div>
  )
}

export default App
