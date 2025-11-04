import './App.css'
import photo from './assets/step.png'
function Photo(){
  return(
  <>
    <img className='img' src={photo} />
  </>

  )
}
function Form(){
  return(
    <>
    <div className='containor1'>
     <h1>Get Started Now</h1>
     <p>Lets create your account</p>
      
      <form >
        <div>
          <label className='text1' >Full Name</label>
          </div>
          <div>
          <input type="text" id="fullName" name="fullName" required style={{ width: '80%', padding: '8px', boxSizing: 'border-box' }}/>
        </div>

        <div>
          <label >Phone Number</label>
            </div>
          <div>
          <input type="tel" id="phoneNumber" name="phoneNumber"  required style={{ width: '80%', padding: '8px', boxSizing: 'border-box' }} />
        </div>

        <div>
          <label>Email</label>
            </div>
          <div>
          <input type="email" id="email" name="email" required style={{ width: '80%', padding: '8px', boxSizing: 'border-box' }} />
        </div>

        <div>
          <label >Password</label>
            </div>
          <div>
          <input  type="password"  id="password" name="password" required style={{ width: '80%', padding: '8px', boxSizing: 'border-box' }} />
        </div>

      <div>
        <label >Confirm Password</label>
          </div>
          <div>
          <input  type="password"  id="confirm-password" name="confirmPassword" required style={{ width: '80%', padding: '8px', boxSizing: 'border-box' }} />
      </div>

      <div>
          <input type="checkbox" id="agreed" name="agreed"  style={{ marginRight: '8px' }}/>
    
          <label htmlFor="agreed">I agree to Term & condition</label>
      </div>
  
      <div>
        <button className='button1' type="button" > Sign up </button>
        </div>

      <div>
        <label>or</label>
      </div>
      <div>
        <button className='button2' type="button"  > Sign up with google</button>
        </div>
      </form>
      </div>
      </>
  )
}


function App(){
  return (
    <>
    <div className='containor'>
     <Photo />
     <Form />
     </div>
    </>
  )
}

export default App
