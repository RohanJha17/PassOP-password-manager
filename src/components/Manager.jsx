import React from "react";
import { useRef, useState, useEffect } from "react";
import { ToastContainer, toast } from 'react-toastify';
import { v4 as uuidv4 } from 'uuid';


const Manager = () => {
  const ref = useRef();
  const passwordRef = useRef();
  const [form, setForm] = useState({site: "", username: "", password: ""})
  const [passwordArray, setPasswordArray] = useState([])
  const [editId, setEditId] = useState(null);


  const getPasswords = async () => {
    let req = await fetch("http://localhost:3000/");

    let passwords = await req.json();
    setPasswordArray(passwords)
  }

  useEffect(() => {
    getPasswords() 
  }, [])
  

  const showPassword = () => {
    passwordRef.current.type = "text"
    if (ref.current.src.includes("icons/eyecross.png")) {
      ref.current.src = "icons/eye.png";
      passwordRef.current.type = "text"
    } else {
      ref.current.src = "icons/eyecross.png";
      passwordRef.current.type = "password"
    }
  }

  const savePassword = async () => {
    if(form.site.length <= 3 || form.username.length <= 3 || form.password.length <= 3){
      toast.error('Password not Saved!', {
          position: "top-right",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: false,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "colored",
      }); 
      return;
    }
      
    // EDIT MODE
    if (editId) {
      const updatedPassword = { ...form, id: editId };

      // update UI
      setPasswordArray(prev =>
        prev.map(item => item.id === editId ? updatedPassword : item)
      );

      // update DB
      await fetch("http://localhost:3000/", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedPassword)
      });

      setEditId(null);
    }
    // ADD MODE
    else {
      const newPassword = { ...form, id: uuidv4() };

      setPasswordArray(prev => [...prev, newPassword]);

      await fetch("http://localhost:3000/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newPassword)
      });
    }

    setForm({ site: "", username: "", password: "" });
    toast.success('Password Saved!', {
      position: "top-right",
      autoClose: 4000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "colored",
    });
  };

  const deletePassword = async (id) => {
    console.log("Deleting password of " + id)
    let c = confirm("Do you really want to Delete Password?")
    if(c){
        setPasswordArray(passwordArray.filter(item => item.id !== id))
           
        await fetch("http://localhost:3000/", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id }) })

        // localStorage.setItem("passwords", JSON.stringify(deletePassword))

        toast.success('Password Deleted!', {
        position: "top-right",
        autoClose: 4000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "colored",
    });
    }
  }

  const editPassword = (id) => {
    const item = passwordArray.find(p => p.id === id);
    setForm(item);
    setEditId(id); // mark edit mode
};


  const handelChange = (e) => {
    setForm({...form, [e.target.name]: e.target.value})
  }

  const copyText = (text) => {
    toast.success('Copy to Clipboard!', {
        position: "top-right",
        autoClose: 4000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "colored",
    });
    navigator.clipboard.writeText(text)
  }

  return (
    <>
    <ToastContainer
        position="top-right"
        autoClose={4000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
    />
      <div className="absolute inset-0 -z-10 h-full w-full overflow-hidden">
        <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-77.5 w-77.5 rounded-full bg-green-400 opacity-20 blur-[100px]"></div>
      </div>

      <div className="my-container pt-24 px-2 min-h-[85vh]">
        <h1 className="text-4xl font-bold text-center">
          <span className="text-green-500"> &lt;</span>
          <span>Pass</span>
          <span className="text-green-500">OP/&gt;</span>
        </h1>
        <p className="text-center text-lg text-green-800 font-semibold">
          Your own Password Manager
        </p>

        <div className="flex flex-col gap-8 p-4 text-black">
          <input value={form.site} onChange={handelChange} className="rounded-full border-2 border-green-500 w-full px-5 py-1" type="text" placeholder="Enter Website URL" name="site" id="site"/>

          <div className="flex flex-col md:flex-row w-full gap-8">
            <input value={form.username} onChange={handelChange} className="rounded-full border-2 border-green-500 w-full px-5 py-1 text-black" placeholder="Enter Username" type="text" name="username" id="username"/>

            <div className="relative">
              <input ref={passwordRef} value={form.password} onChange={handelChange} className="rounded-full border-2 border-green-500 w-full px-5 py-1 text-black" placeholder="Enter Password" type="password" name="password" id="password"/>
              <span className="absolute right-1 top-1 cursor-pointer" onClick={showPassword}>
                <img ref={ref} className="p-1 w-7" src="icons/eyecross.png" alt="eye" />
              </span>
            </div>
          </div>

          <div className="flex justify-center">
            <button onClick={savePassword} className="flex justify-center gap-2 items-center bg-green-500 hover:bg-green-400 rounded-full px-8 py-1 text-center text-lg font-bold cursor-pointer border border-green-900">
              <lord-icon
                src="https://cdn.lordicon.com/efxgwrkc.json"
                trigger="hover"
              ></lord-icon>
              Save
            </button>
          </div>
        </div>

        <div className="passwords">
            <h2 className="font-bold text-2xl py-4">Your Passwords</h2>
            {passwordArray.length === 0 && <div>No Passwords to show</div>}
            {passwordArray.length !== 0 && <table className="table-auto w-full rounded-md overflow-hidden mb-12">
                <thead className="bg-green-700 text-white">
                    <tr>
                        <th className="py-2">Site</th>
                        <th className="py-2">Username</th>
                        <th className="py-2">Password</th>
                        <th className="py-2">Actions</th>
                    </tr>
                </thead>
                <tbody className="bg-green-100">
                    {passwordArray.map((item, index) => {
                      return <tr key={index}>
                            <td className="py-2 border border-white">
                              <div className="flex items-center justify-center gap-2">
                                <a href={item.site} target="_blank">{item.site}</a>
                                <div className="lordiconcopy size-7 cursor-pointer" onClick={()=>{copyText(item.site)}}>
                                    <lord-icon
                                        style={{ "width": "25px", "height": "25px", "paddingTop": "3px", "paddingLeft": "3px" }}
                                        src="https://cdn.lordicon.com/iykgtsbt.json"
                                        trigger="hover" >
                                    </lord-icon>
                                </div>
                              </div>
                            </td>
                            <td className="py-2 border border-white">
                              <div className="flex items-center justify-center gap-2">
                                <span>{item.username}</span>
                                <div className="lordiconcopy size-7 cursor-pointer" onClick={()=>{copyText(item.username)}}>
                                    <lord-icon
                                        style={{ "width": "25px", "height": "25px", "paddingTop": "3px", "paddingLeft": "3px" }}
                                        src="https://cdn.lordicon.com/iykgtsbt.json"
                                        trigger="hover" >
                                    </lord-icon>
                                </div>
                              </div>
                            </td>
                            <td className="py-2 border border-white">
                              <div className="flex items-center justify-center gap-2">     
                                <span>{"*".repeat(item.password.length)}</span>
                                <div className="lordiconcopy size-7 cursor-pointer" onClick={()=>{copyText(item.password)}}>
                                    <lord-icon
                                        style={{ "width": "25px", "height": "25px", "paddingTop": "3px", "paddingLeft": "3px" }}
                                        src="https://cdn.lordicon.com/iykgtsbt.json"
                                        trigger="hover" >
                                    </lord-icon>
                                </div>
                              </div>
                            </td>
                            <td className='justify-center py-2 border border-white text-center'>
                                <span className='cursor-pointer mx-1' onClick={()=>{editPassword(item.id)}}>
                                    <lord-icon
                                        src="https://cdn.lordicon.com/gwlusjdu.json"
                                        trigger="hover"
                                        style={{"width":"25px", "height":"25px"}}>
                                    </lord-icon>
                                </span>
                                <span className='cursor-pointer mx-1'onClick={()=>{deletePassword(item.id)}}>
                                    <lord-icon
                                        src="https://cdn.lordicon.com/skkahier.json"
                                        trigger="hover"
                                        style={{"width":"25px", "height":"25px"}}>
                                    </lord-icon>
                                </span>
                            </td>
                        </tr>
                    })}
                </tbody>
            </table>}
        </div>
      </div>
    </>
  );
};

export default Manager;