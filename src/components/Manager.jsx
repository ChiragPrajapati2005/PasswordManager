import React from "react";
import { useRef } from "react";
import { useState, useEffect } from "react";
import { ToastContainer, toast, Bounce } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { v4 as uuidv4 } from "uuid";

const Manager = () => {
  const [form, setform] = useState({ site: "", username: "", password: "" });
  const [passwordArray, setpasswordArray] = useState([]);
  const ref = useRef();
  const passwordref = useRef();

  const getpasswords = async ()=>{
    let res = await fetch("https://passwordmanager-yoe6.onrender.com")
    let passwords = await res.json();
    setpasswordArray(passwords);
    console.log(passwords)
  }



  useEffect(() => {
    getpasswords();
    
  }, []);

  const copyText = (text) => {
    toast("Copied to clipboard", {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "light",
      transition: Bounce,
    });
    navigator.clipboard.writeText(text);
    //  alert("Copied to clipboard")
  };

  const showpassword = () => {
     
    
     if (ref.current.src.includes("public/hidden.png")) {
        ref.current.src = "public/eye.png";
        
        passwordref.current.type = "password";
      } else {
       
      passwordref.current.type = "text";
      ref.current.src = "public/hidden.png";
    }
  };

  const savepassword = async () => {
    if(form.site.length > 3 && form.username.length > 3 && form.password.length > 3){

      const newentry = {...form , id : uuidv4()};
      await fetch("http://localhost:3000/", {method : "POST" , headers : {"Content-Type" : "application/json"}, body : JSON.stringify(newentry)})
      toast("Password Saved Successfully", {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
        transition: Bounce,
      });
      setpasswordArray([...passwordArray, newentry]);
    // localStorage.setItem("passwords", JSON.stringify([...passwordArray, {...form , id :  uuidv4()}]));
    console.log([...passwordArray, newentry]);
    setform({ site: "", username : "" , password : ""})
  }
    else{
      toast("Password Not saved ", {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "light",
      transition: Bounce,
    });
    }
  };

  const deletePassword = async (id) => {
   console.log("delete ID is " , id)
   toast("Password deleted", {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "light",
      transition: Bounce,
    });
   let c = confirm("Do you really want to delete this password ?")
   if(c){
    setpasswordArray(passwordArray.filter((item)=> item.id !== id));
    await fetch("http://localhost:3000/", {method : "DELETE" , headers : {"Content-Type" : "application/json"}, body : JSON.stringify({...form , id : id})})
    // localStorage.setItem("passwords", JSON.stringify(passwordArray.filter((item)=> item.id !== id)));
   }
  };

  const editPassword = (id)=>{
   console.log("edit id is" , id)
   setform(passwordArray.filter((item)=> item.id === id)[0])
   setpasswordArray(passwordArray.filter((item)=> item.id !== id));
   localStorage.setItem("passwords", JSON.stringify(passwordArray.filter((item)=> item.id !== id)));
  }

  const handleChange = (e) => {
    setform({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        transition={Bounce}
      />

      <div>
        <div className="absolute inset-0 -z-10 h-full w-full bg-green-200 [background:radial-gradient(125%_125%_at_50%_10%,#fff_40%,#63e_100%)]"></div>
        <div className="mycontainer p-3 pt-3 md:mycontainer min-h-[89vh]">
          <h1 className="text-2xl font-bold text-center mt-3">
            <span className="text-green-600 text-2xl">&lt;</span>
            Pass
            <span className="text-green-600 text-2xl">OP/&gt;</span>
          </h1>
          <p className="text-green-600 text-lg text-center">
            Your Own Password Manager
          </p>
          <div className="flex flex-col text-black-4 gap-3 mt-5 items-center">
            <input
              value={form.site}
              onChange={handleChange}
              type="text"
              placeholder="Enter website URL"
              className="bg-sky-50 border border-green-500 w-full rounded-full py-1 p-4"
              name="site"
            />
            <div className="flex flex-col md:flex-row  gap-3 w-full justify-between">
              <input
                value={form.username}
                onChange={handleChange}
                type="text"
                placeholder="Enter username"
                className="bg-sky-50 border border-green-500 rounded-full p-4 py-1 w-full"
                name="username"
              />
              <div className="relative w-full">
                <input 
                  ref={passwordref}
                  value={form.password}
                  onChange={handleChange}
                  type="password"
                  placeholder="Enter password"
                  className="bg-sky-50 border border-green-500 rounded-full w-full p-3 pr-10 py-1"
                  name="password"
                />
                <span
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 cursor-pointer text-sm"
                  onClick={showpassword}
                >
                  <img className="" ref={ref} width={23} src="public/eye.png" alt="" />
                </span>
              </div>
            </div>
            <button
              className="flex mt-2 border-green-600 border-1 items-center justify-center gap-2 bg-green-500 rounded-full px-8 py-1.5 cursor-pointer w-fit hover:bg-green-400"
              onClick={savepassword}
            >
              <span className="w-fit h-fit">
                <img
                  className="w-7 bg-green-600 text-green-600 rounded-full "
                  src="https://img.icons8.com/?size=100&id=fCO7Psa7wR4q&format=png&color=000000"
                  alt=""
                />
              </span>
              Save Password
            </button>
          </div>
          <div className="passwords  mt-10">
            <h2 className="font-bold text-2xl py-3">Your Passwords</h2>

          <div className="h-64 overflow-y-scroll">

  {passwordArray.length === 0 && (
              <div className=" text-center text-gray-500 py-4 ">
                No passwords saved yet.
              </div>
            )}
            {passwordArray.length != 0 && (
              <table className="table-auto w-full mb-5 rounded-md overflow-hidden ">
                <thead className="bg-green-700 text-white w-full">
                  <tr>
                    <th className="py-2">Site</th>
                    <th className="py-2">Username</th>
                    <th className="py-2">Passwords</th>
                    <th className="py-2">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-green-100">
                  {passwordArray.map((item) => (
                    <tr key={item.id} className="">
                      <td className="py-1.5 border-2 border-white text-center  ">
                        <div
                          className="iconcopy justify-center flex items-center gap-2"
                          onClick={() => {
                            copyText(item.site);
                          }}
                        >
                          <a
                            href={item.site}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {item.site}
                          </a>
                          <div className="cursor-pointer">
                            <img
                              className="w-4"
                              src="public/icons8-copy-24.png"
                              alt=""
                            />
                          </div>
                        </div>
                      </td>
                      <td className="py-1.5 border-2 border-white text-center ">
                        <div
                          className="iconcopy justify-center flex items-center gap-2"
                          onClick={() => {
                            copyText(item.username);
                          }}
                        >
                          {item.username}
                          <div className="cursor-pointer">
                            <img
                              className="w-4"
                              src="public/icons8-copy-24.png"
                              alt=""
                            />
                          </div>
                        </div>
                      </td>
                      <td className="py-1.5 border-2 border-white text-center">
                        <div
                          className="iconcopy justify-center flex items-center gap-2"
                          onClick={() => {
                            copyText(item.password);
                          }}
                        >
                          {item.password}
                          <div className="cursor-pointer">
                            <img
                              className="w-4"
                              src="public/icons8-copy-24.png"
                              alt=""
                            />
                          </div>
                        </div>
                      </td>
                      <td className="py-1.5 border-2 border-white text-center flex justify-center items-center gap-3">
                        <span className="" onClick={() => { editPassword(item.id) }}>
                          <img
                            className="w-6"
                            src="https://img.icons8.com/?size=100&id=sgywYSF7gZmd&format=png&color=000000"
                            alt=""
                          />
                        </span>
                        <span className="" onClick={() => { deletePassword(item.id) }}>
                          <img
                            className="w-6"
                            src="https://img.icons8.com/?size=100&id=4B0kCMNiLlmW&format=png&color=000000"
                            alt=""
                          />
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
          </div>
      </div>
    </>
  );
};

export default Manager;
