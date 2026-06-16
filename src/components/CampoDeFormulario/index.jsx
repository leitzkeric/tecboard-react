import "./campo-formulario.estilos.css";
// desconstruindo
export function CampoDeFormulario({ children }) {
  return <fieldset className="campo-form">{children}</fieldset>;
}
