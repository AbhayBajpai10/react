import { Fragment, useActionState, useId} from "react";
import "./App.css";

function App() {
  const handlesubmit = async (prevdata, formdata) => {
    let name = formdata.get("name");
    let pass = formdata.get("password");
    await new Promise((res) => setTimeout(res, 2000));
    console.log(name, pass);

    if (name && pass) {
      return { message: "Data submitted successfully", name, pass };
    } else {
      return { error: "Failed ", data, name };
    }
  };
  const [data, action, pending] = useActionState(handlesubmit, undefined);

  function Formcomp() {
    const name = useId();
    const pass = useId();
    const skills = useId();
    return (
      <form action="">
        <label htmlFor={name}></label>
        <input id={name} type="text" placeholder="Enter name" /> <br />
        <br />
        <label htmlFor={pass}></label>
        <input id={pass} type="text" placeholder="Enter password" /> <br />
        <br />
        <label htmlFor={skills}></label>
        <input id={skills} type="text" placeholder="Enter skills" />
        <br />
        <br />
      </form>
    );
  }
  return (
    <>
      <h1>Useaction state hook- for handling forms</h1>
      {/* it updates state based on the result of a form action  */}
      <form action={action}>
        <input
          defaultValue={data?.name}
          type="text"
          name="name"
          placeholder="enter name"
        />
        <br />
        <br />
        <br />
        <input
          defaultValue={data?.pass}
          type="password"
          name="password"
          placeholder="enter pass"
        />
        <br />
        <br />
        <button disabled={pending}>submit data</button> <br />
        <br />
        {data?.error && <span style={{ color: "red" }}>{data?.error}</span>}
        {data?.message && (
          <span style={{ color: "green" }}>{data?.message}</span>
        )}
      </form>
      <h3>Name: {data?.name}</h3>
      <h3>Password: {data?.pass}</h3>

      <br />
      <br />
      <br />
      <br />
      <h1>UseID Hooks</h1>
      {/* for generating unique ids that can be passed to access attributes  */}
      <div>  
        <Formcomp /> 
        {/* diff id for every components */}
        <hr />
        <Formcomp />
        <hr />
        <Formcomp />
        <hr />
        <Formcomp />
        <hr />
      </div>


      {/* fragments in react  */}
      <hr /><hr /><hr />
      {/* if we use div, it creates extra element, which will use space in page  */}
      <Fragment>
        <h1>Fragment in React js</h1>
        <h1>Fragment in React js</h1>
      </Fragment>
    </>
  );
}

export default App;
