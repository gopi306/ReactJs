import React, { useState } from 'react'

const LogInForm = () => {

    let [state,setState]=useState({
        user:{
            username:'',
            password:''
        }
    });

    let{user}=state;

    let updateUserName=(event)=>{
        setState((state)=>({
            user:{
                ...state.user,
                username:event.target.value
            }


        }))
    }
    let updatePassword=(event)=>{
        setState(()=>({
            user:{
                ...state.user,
                password:event.target.value
            }
        }))
    };

    let submitForm=(e)=>{
         e.preventDefault();
         console.log(user);
         
    }
  return (
    <React.Fragment>
        <div className="container mt-3">
            <div className="row">
                <div className="col-mb-3">
                    <div className="card">
                        <div className="card-header">
                            <h3>LogIn Form</h3>
                        </div>
                        <div className="card-body">
                           <form  onSubmit={submitForm}>
                            <div className="mb-3">
                                <input type="text" className='form-control' placeholder='userName' value={user.username}  onChange={updateUserName}/>
                            </div>
                            <div className="mb-3">
                                <input type="password" className='form-control' placeholder='password' value={user.password}  onChange={updatePassword}/>
                            </div>
                            <div className="mb-3">
                                <input type="submit"  className='btn btn-success btn-sm' value="Login"/>
                            </div>
                           </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </React.Fragment>
  )
}

export default LogInForm
