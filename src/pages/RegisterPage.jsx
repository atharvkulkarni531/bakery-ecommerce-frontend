import { useContext, useState } from "react";
import AuthContext from "../context/AuthContext";

const RegisterPage = () => {

// Here we defines javascript code

// Why we use `useState` 
// we use the `useState` to manage the forms input state for email or password
// As well as any loading or error states
// This lines initializes the `email` state variable with an empty string and provides the `setEmail` function to update it
const [email, setEmail] = useState('');



// This line initialize the `password` state variable and its its updater function `setPassword`
const[password_hash, setPassword_hash] = useState('');

// This line intialize the `loading` state variable and its updater function `setLoading`
const[loading, setLoading] = useState(false);

// This line intialize the `error` state which will store the any registration error message
const[error, setError] = useState(null);

const {registerAuth} = useContext(AuthContext);

// Why we use an asynchronous function for `handleSubmit`
// The registration process involves a request to the backend, which is an
// asinchronous operation. using async/await makes the code more readable and
// hels us handle the sequence of events (sending the request, waiting for a response)..
// This asynchronous function is called when the form is submitted
const handleSubmit = async (e) => {
    // `e.preventDefault()` prevents the default form submission behaviour which could cause page reload
    e.preventDefault();

    // set the `loading` state to `true` to indicates that the registration process has started
    setLoading(true);

    // clear any previous error messages before attempting a new registration
    setError(null);

    // A `try...catch` block is used to handle success and failure of the asynchronous operation..
    try{
        // call the `register` function from the AuthContext 
        // The `await` keyword puases the execution until the `register` promise is resolved
        await registerAuth(email, password_hash) 
    } 
    catch (error){
        // If an error occures during registration the catch block is executed....
        // Log the error to the console for debugging purposes
        console.error(error);

        // We checks specific error message to provide a better feedback to the user 
        // the `?` operator is a ternary operator which is shorthand for an `if....else` statement
        const errorMessage = error.messsage === 'Email already exist' ? 
        'This email is already in use. Please try a different one':
        'Failed to register. Please try again later'
        // Set the `error` state with the appropriate message, which will be displayed to the user
        setError(errorMessage);
    }finally{
        setLoading(false);
        setEmail('');
        setPassword_hash('');
    }
    
};

    // The `return` statement renders the components JSX(React's syntax for  HTML-like code)
    // Without return statement we can't run the code
    return(
        // We use the standard HTML tags with Bootstrap Classes for styling to maintain
        // consistency across our components....
        // This is the main container `div` with Bootstrap classes for centering content
        // p-4 is padding , sm is small , rem is root em


        <div className="container d-flex justify-content-center align-items-center " style={{minHeight:'80vh'}}>
        {/* This `div` acts as a card with padding a shadow and a fixed width */}

        <div className="card p-4 shadow-sm" style={{width: '25rem'}}>
        {/* A heading for the form */}

        <h2 className="text-center mb-4">Register</h2>
        {/* We use conditional rendering to show an error message if the `error` state is not null */}
        {/* If the error is a truthy value, the `div` with the alert will be render */}

        {error && <div className="alert alert-danger"> {error} </div>}
        {/* The form element with an `onSubmit` event handler that calls `handleSubmit` function */}
        <form onSubmit={handleSubmit}> 
            {/* A `div` for the email input */}
            <div className="mb-3">
                {/* A label for the eamil input, `htmlFor` links it to input field's id */}
                <label htmlFor="formEmail" className="form-label"> Email Address </label>
                {/* The email input feild */}
                <input
                    type="email"
                    className="form-control"
                    id="formEmail"
                    placeholder="Enter your email"
                    // `value ={email}` binds the input value to the `email` state
                    value={email}
                    // `onChange` updates the `email` state whenever the user type
                    onChange={(e => setEmail(e.target.value))}
                    // `required` is an HTML attribute that makes the feilds mandatory
                    required
                />
            </div>

            <div className="mb-3">
                {/* A label for the password input, `htmlFor` links it to input field's id */}
                <label htmlFor="formPassword" className="form-label"> Password </label>
                {/* The password input feild */}
                <input
                    type="password"
                    className="form-control"
                    id="formPassword"
                    placeholder="Enter your password"
                    // `value ={password}` binds the input value to the `password` state
                    value={password_hash}
                    // `onChange` updates the `password` state whenever the user type
                    onChange={(e => setPassword_hash(e.target.value))}
                    // `required` is an HTML attribute that makes the feilds mandatory
                    required
                />
            </div>

            {/* The submit button */}
        <button type="submit" className="btn btn-primary w-100"
        // The `disabled` attribute is set to `true` if `loading` is true
        // preventing multiple submission while a request is in progress
        disabled={loading}
        >
            {/* This uses a ternary operator to conditionaly change the buttons text */}
            
            {loading ? 'Registering...':'Register'}
        </button>

            </form>
          </div>
        </div>
    )
}


export default RegisterPage;