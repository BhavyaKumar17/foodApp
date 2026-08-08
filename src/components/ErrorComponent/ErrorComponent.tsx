import { useRouteError } from "react-router-dom";

const ErrorComponent = () => {
  console.log(useRouteError());
  return <h1>hi</h1>;
};
export default ErrorComponent;
