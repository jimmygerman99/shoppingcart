import { useRouteError } from "react-router";

export default function ErrorPage(){
    const error = useRouteError;
    console.error();
    return (
        <div id="error-page">
            <h1>oops</h1>
            <p>You ran into a website that doesn't exist </p>
            <p>
                <i>{error.statusText || error.message}</i>
            </p>
        </div>
    );
}