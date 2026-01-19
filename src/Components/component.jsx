function Child() {
  return <h2>I am a React Component!</h2>;
}
function Child2(){
    return <h3>I am also component of React!</h3>
}
function Parent() {
  return (
    <>
      <h1>I am the component of React</h1>
      <Child />
      <Child2 />
    </>
  );
}

export default Parent;
