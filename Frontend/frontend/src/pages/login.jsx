import { useState } from "react";   
function Login() {
  const [data, setData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e)=>{
const { name, value} = e.target
setData((prev)=>({
    ...prev,
    [name]: value
}))

  }

  const handleClick= ()=>{
    if(data.email && data.password){
        console.log(data)
        return
    }

    else{
        alert("Please fill all the fields")
    }
  }
  return (
    <div>
      <h2>Login Page</h2>
      <form>
        <div>
          <input
            type="email"
            placeholder="Email"
            value={data.email}
            name="email"
            onChange={handleChange}
          />
        </div>
        <div>
          <input
            type="password"
            placeholder="Password"
            value={data.password}
            name="password"
            onChange={handleChange}
          />
        </div>
        <button type="submit" onClick={handleClick}>Login</button>
      </form>
    </div>
  );
}
export default Login;
