export default function BgHeader() {
  return (
    <div className="bg-header" style={{ backgroundImage: 'url(/images/bg-header.png)' }}>
      <div className="overlay pos-ab">
        <div className="wrapper text-header">
          <h1>grill restaurant <br />for the whole family</h1>
        </div>
        {/*/.text-header*/}
      </div>
      {/*/.overlay*/}
    </div>
  );
}
