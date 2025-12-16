import '../styles/ignnis.css'

export const Ignnis = ({titulo,intro}) => {
  return (
    <>
<<<<<<< HEAD
 

      {/* COMIC */}
      <section className="text-center py-5" style={{ background: "#45aa87", color: "#0f2d23" }}>
        <div className="container">
          <h2 className="mb-5 fw-bold">CÓMIC INTERACTIVO</h2>

          <div className="row justify-content-center mb-5">

            {[
              { img: "Aina", name: "Aina" },
              { img: "Padre", name: "Padre Theo" },
              { img: "Monstruo", name: "Neirak" },
              { img: "Kiran", name: "Kiran" },
            ].map     ((p) => (
              <div className="col-md-3 mb-4">
                <img
                  src={`/public/${p.img}.png`}
                  className="img-fluid mb-3"
                  style={{ maxWidth: "220px" }}
                />
                <h5 className="fw-bold mt-2">{p.name}</h5>
                <p style={{ maxWidth: "260px", margin: "0 auto" }}>
                  Ex-sacerdote expulsado por fusionar teología cristiana...
                </p>
              </div>
            ))}

          </div>

          <button className="btn btn-outline-dark px-5">VER CÓMIC</button>
        </div>
      </section>

      {/* TIENDA */}
      <section className="py-5" style={{ background: "#353535", color: "white" }}>
        <div className="container">

          <h2 className="text-center py-3 mb-5" style={{ background: "#2f7d63" }}>
            Nuestra Tienda
          </h2>

          <div className="row text-center">

            {[
              { name: "Buso con chompa IGNNIS", price: "150.000", img: "buso.png" },
              { name: "Taza de cerámica IGNNIS", price: "25.000", img: "taza.png" },
              { name: "Libro IGNNIS", price: "110.000", img: "libroo.png" },
            ].map((p) => (
              <div className="col-md-4 mb-5">
                <h5 style={{ color: "#4fd1a5" }}>{p.name}</h5>

                <img src={`/public/${p.img}`} className="img-fluid mb-3" />

                <p style={{ color: "#4fd1a5" }}>${p.price}</p>

                <button
                  className="btn mb-3"
                  style={{
                    border: "2px solid #4fd1a5",
                    color: "#4fd1a5",
                    fontSize: "0.85rem",
                  }}
                >
                  AÑADIR A LA BOLSA <i className="bi bi-bag"></i>
                </button>

                <div className="d-flex justify-content-center gap-3" style={{ color: "#4fd1a5" }}>
                  <i className="bi bi-heart"></i>
                  <i className="bi bi-chat"></i>
                  <i className="bi bi-send"></i>
                  <i className="bi bi-bookmark"></i>
                  <i className="bi bi-three-dots-vertical"></i>
                </div>
              </div>
            ))}

          </div>

=======
       {/* INTRO */}
      <section style={{ minHeight: "90vh" }}>
        <div className="container-fluid">
          <div className="row g-0">

            <div
              className="col-md-6 d-flex flex-column justify-content-center align-items-start"
              style={{
                backgroundColor: "#9ff0c8",
                minHeight: "90vh",
                padding: "3.5rem",
                position: "relative",
              }}
            >
              <img
                src="/public/marca-de-agua.png"
                alt=""
                style={{
                  position: "absolute",
                  top: "2.5rem",
                  left: "2.5rem",
                  width: "140px",
                }}
              />

              <h2
                className="fw-bold"
                style={{
                  fontSize: "3.2rem",
                  lineHeight: "1",
                  color: "#133825",
                }}
              >
                {intro}
              </h2>

              <button
                className="btn px-5"
                style={{
                  border: "2px solid #133825",
                  color: "#133825",
                  background: "transparent",
                  padding: "0.6rem 1.2rem",
                  fontWeight: "700",

                  borderRadius: "6px",
                }}
              >
                {titulo}
              </button>
            </div>

            <div
              className="col-md-6 position-relative"
              
              style={{ minHeight: "90vh" }}
            >
              <img
                src="/public/imagen-section2.jpg"
                className="img-fluid w-100 h-100"
                style={{ objectFit: "cover" }}
                
              />

              <div
                style={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  right: 0,
                  background: "rgba(3,92,73,0.88)",
                  color: "#fff",
                  padding: "1.2rem 2rem",
                  fontSize: "0.9rem",
                  lineHeight: "1.5",
                }}
              >
                <p className="m-0">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed
                  lobortis eleifend metus sed finibus...
                </p>
              </div>
            </div>

          </div>
>>>>>>> 6e0978af4e1ebd03e7fa565af3c03c73d814f64e
        </div>
      </section>

     
<<<<<<< HEAD

=======
>>>>>>> 6e0978af4e1ebd03e7fa565af3c03c73d814f64e
    </>
  )
}
