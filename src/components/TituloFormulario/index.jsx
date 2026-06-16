import "./titulo-formulario.estilos.css";
// props é um OBJETO
// podemos usar qualquer nome no parâmetro
export function TituloFormulario(props) {
  return <h2 className="titulo-form">{props.children}</h2>;
}
