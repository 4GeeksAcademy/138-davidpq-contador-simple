export default function Timer({ numero }) {
    let numStr = String(numero)
    for (let index = 0; 6 > numStr.length; index++) {
        numStr = `0${numStr}`
    }    
    
    return (
        <div className="bg-dark d-flex align-items-center justify-content-center min-vh-100">
            <div className="d-flex align-items-center gap-3 p-4 bg-black rounded-4 shadow-lg">

                <div className="bg-secondary text-white p-3 rounded-3 fs-1 d-flex align-items-center justify-content-center" style={{width: "70px", height: "85px"}}>
                    <img src="/src/img/clock-regular-full.svg" alt="Reloj" />
                </div>

                <div className="d-flex gap-2">
                    {
                        [... numStr].map((numPos, index)=>{
                            return (<div key={index} className="bg-secondary text-white text-center rounded-3 shadow-sm fw-bold fs-1 d-flex align-items-center justify-content-center" style={{width: "65px", height: "85px"}}>{numPos}</div>)
                        })
                    }
                    
                </div>

            </div>
        </div>
    )
}