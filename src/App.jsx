import React from 'react'
import Product from './Product';

async function fetchProduct(path) {
  try {
    const res = await fetch(`https://ranekapi.origamid.dev/json/api/produto/${path}`);
    const json = await res.json();
    window.localStorage.setItem('product', path);

    return json;
  } catch (err) {
    console.error(err);
  }
}

const App = () => {
  const [data, setData] = React.useState(null)

  async function handleClick(event) {
    const path = event.target.textContent.toLowerCase();
    setData(await fetchProduct(path));
  }

  React.useEffect(() => {
    const path = window.localStorage.getItem('product');
    if(!path) return

    const fetchData = async () => setData(await fetchProduct(path));
    fetchData();
  }, []);

  return (
    <section>
      <div className="controls">
        <button style={{margin: "0 1rem"}} onClick={handleClick}>Notebook</button>
        <button style={{margin: "0 1rem"}} onClick={handleClick}>Smartphone</button>
        <button style={{margin: "0 1rem"}} onClick={handleClick}>Tablet</button>
      </div>
      {data && <Product data={data}/>}
    </section>
  )
}

export default App