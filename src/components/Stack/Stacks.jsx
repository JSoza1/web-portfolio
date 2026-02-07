import "./Stacks.css";
import { stackFront, stackBack, stackTools } from "../../data/stack";

function Stacks() {
    return (
        <section id="stack">
            <h2>Stack</h2>
            <div className="stacks">
                <div className="stacks__containers">
                    <h3>Frontend</h3>
                    <div className="stack__sub-container">
                        {stackFront.map(Tecnologia => (
                            <p key={Tecnologia} className="stack__item">{Tecnologia}</p>
                        ))}
                    </div>
                </div>
                <div className="stacks__containers">
                    <h3>Backend</h3>
                    <div className="stack__sub-container">
                        {stackBack.map(Tecnologia => (
                            <p key={Tecnologia} className="stack__item">{Tecnologia}</p>
                        ))}
                    </div>
                </div>
                <div className="stacks__containers">
                    <h3>Herramientas y otros</h3>
                    <div className="stack__sub-container">
                        {stackTools.map(Tecnologia => (
                            <p key={Tecnologia} className="stack__item">{Tecnologia}</p>
                        ))}
                    </div>
                </div>
            </div>
        </section>
      );
}

export default Stacks;