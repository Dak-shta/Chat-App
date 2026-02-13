import React from 'react'
import logo_big from './logo_big.png'
import './Login.css';



const Login = () => {
  return (
    <div className='login'>
      <div className='logo'>
        <img src={logo_big}/></div>s
        <form className='login-form'>
          <h2>Sign Up</h2>
          <input type='text' placeholder='Useranme...'className='form-input'></input>
          <input type='text' placeholder='Email Address...'className='form-input'></input>
          <input type='password' placeholder='Password...' className='form-input'></input>
        <button type='submit'>Sign Up</button>
        <div className='terms'>
          <input type='checkbox'/>
          <p>Agree to the Terms & Conditions.</p>
        </div>
        <div className='login-forget'>
          <p className='login-toggle'>Already have an account <span>Click here</span></p>
        </div>
        </form>
    </div>
  )
}

export default Login