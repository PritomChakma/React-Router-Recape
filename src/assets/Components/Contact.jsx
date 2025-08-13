const Contact = () => {
const handleSubmit = e =>{
    e.preventDefault()
    console.log(e.target.firstName.value);
    console.log(e.target.lastName.value);
    console.log(e.target.email.value);
}


  return (
   <div className="max-w-md mx-auto p-6 bg-base-100 shadow-md rounded-md">
      <h2 className="text-2xl font-bold mb-4">Contact Form</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          className="input input-bordered w-full"
          type="text"
          placeholder="First Name"
          name="firstName"
        />
        <input
          className="input input-bordered w-full"
          type="text"
          placeholder="Last Name"
          name="lastName"
        />
        <input
          className="input input-bordered w-full"
          type="email"
          placeholder="Email Address"
          name="email"
        />
        <button className="btn btn-primary w-full" type="submit">
          Submit
        </button>
      </form>
    </div>
  );
};

export default Contact;
