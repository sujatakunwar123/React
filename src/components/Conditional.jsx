let age=14;

let english=50;
let nepali=60;
let math=70

const Conditional = () => {
  if(english<40||nepali<40||math<40) return <div>you are fail</div>;
  else
  return (
    <div>
      {/* <div>{name}</div>
      <div>{address}</div>
      <div>{telephone}</div> */}

       <div>you are pass</div>
      
    </div>
  );
}

export default Conditional;