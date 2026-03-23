import styles from "./Comanda.module.css"

function Comanda({pedidos}){
    const valorTotal = pedidos.reduce((acc, item) => {
        return acc + (item.precoUnitario * item.quantidade);
}, 0);

    const valorTaxa = valorTotal + (0.1 * valorTotal) 

    return(
        <>
            <div className={styles.recibo}>
                <div className={styles.cabecalho}>
                    <h2>📃 Resumo do Pedido:</h2>
                    <p> Mesa 04 - Atendente: João </p>
                </div>

                <ul className={styles.lista}>
                    {pedidos.map((item) => {
                        const subTotalItem = item.precoUnitario * item.quantidade;

                        return (
                                <li key={item.id} className={styles.itemLista}>
                                <div className={styles.nomeQuantidade}>
                                    <span>{item.quantidade}</span>
                                    <span>{item.nome}</span>
                                </div>
                                <span>R$ {subTotalItem.toFixed(2)}</span>
                            </li>
                        )
                    })}
                </ul>
                <hr className={styles.linhaDivisoria}/>
                
                <div className={styles.totalDiv}>
                    <span>Total a Pagar:</span>
                    <span className={styles.valorTotal}>R$ {valorTotal.toFixed(2)}</span>
                </div>

                <div className={styles.totalDiv}>
                    <span>+ Taxa de garçon:</span>
                    <span className={styles.valorTaxa}>R$ {valorTaxa.toFixed(2)}</span>
                </div>

            </div>
        </>
    )
}

export default Comanda