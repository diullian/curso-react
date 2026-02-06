function Title(props) {
  return (
    <h1 className="text-white text-3xl font-bold text-center" {...props}>
      {props.children}
    </h1>
  );
}

export default Title;
