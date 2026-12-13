export default function Mensaje({clase="", children}){
    const esError = clase === "error"; //bool de si es error o no clase
    return (
        <p 
            role={esError ? "alert" : "status"}
            className={`rounded-lg border p-3 ${
                esError ? "border-peligro text-peligro" : "border-borde text-suave"
            }`}
        >
            {children}
        </p>
    );
}