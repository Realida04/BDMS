import { useState, useEffect } from "react"
import { API_BASE_URL } from "../lib/api/api"
const tableHead = ["SN", " BloodGroup", " Quantity", "Requested Date"]
function BloodRequest(){
    const[bloodRequest, setBloodRequest] = useState([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)

    useEffect(()=>{
       const fetchData = async()=>{
        try{
const response = await fetch(`${API_BASE_URL}/BloodRequest`)
const result = await response.json()

if(!response.ok){
    throw new Error ("Error Fetching Data")
}

setBloodRequest(result)
        }
        catch(err){
console.log("Something went Wrong", err)
        }
        finally{
            setLoading(false)
        }

       }
       fetchData()
    },[])

    const 
return(
    <div>
        <div>
            {!loading && !error &&(
       <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-700">
            {bloodRequest.length} {bloodRequest.length === 1 ? "patient" : "patients"}
          </span>
       )}
        </div>
       
<div>
    {loading &&( <p className="py-10 text-center text-gray-500">Loading...</p>) }
     {!loading && error && (
        <p className="py-10 text-center text-red-600">{error}</p>
      )}
 {!loading && !error && bloodRequest.length === 0 && (
        <p className="py-10 text-center text-gray-500">No BloodRequest Found...</p>
      )}
      {!loading && !error && bloodRequest.length > 0 && (
        <table>
            <thead>
                <tr >
{tableHead.map((head)=>(
    <th key={head} className="px-4 py-3 font-semibold">{head}</th>
))}
                </tr>
            </thead>
            <tbody>
                {bloodRequest.map((body,index)=>(
                    <tr  key={body.id ?? index}
                  className="transition-colors duration-150 hover:bg-red-50/50">
                        <td>{index +1 }</td>
                        <td>{body.bloodType}</td>
                        <td>{body.quantity}</td>
                        <td>{body.}</td>

                    </tr>
                ))}
            </tbody>
        </table>
      )}
</div>
    </div>
)
}
export default BloodRequest