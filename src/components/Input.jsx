function Input(props) {
  return (
    <input
      className="border border-slate-300 outline-state-400 px-4 py-2 rounded-md"
      {...props}
    ></input>

    // <input
    //   type={props.type}
    //   placeholder={props.placeholder}
    //   className="border border-slate-300 outline-state-400 px-4 py-2 rounded-md"
    //   value={props.value}
    //   onChange={props.onChange}
    // ></input>
  );
}

export default Input;
