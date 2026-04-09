import React from 'react'

const Product = ({data}) => {
    const {nome, preco} = data;
    return (
        <div>
            <h1>{nome}</h1>
            <p>R$ {preco}</p>
        </div>
    )
}

export default Product