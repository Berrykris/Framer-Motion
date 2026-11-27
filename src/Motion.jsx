import { motion, useScroll, useTransform } from "motion/react";
import { useState } from "react";

function Motion() {

    let [hovered, setHovered] = useState(false);

    let { scrollYProgress, scrollY } = useScroll()
    let { scrollXProgress, scrollX} = useScroll()
    let opacity = useTransform(scrollYProgress, [0, 0.2], [0, 1])
    let bg  = useTransform(scrollY, [0, 100], ["hsl(128, 95%, 50%)", "hsl(0, 93%, 50%)"])


    let variants = {
        begin: {
            opacity: 0, 
            x: 200
        },

        end: {
            opacity: 1, 
            x: 0
        },
    }

  return (
    <div>
        <motion.h1 className="tx"
            variants={variants}
            initial= "begin"
            animate= "end"
            transition= {{type: "spring", stiffness: 100, damping: 5}}>
            Framer Motion
        </motion.h1>

        <div className="motion">
            <motion.div className="box"
                initial={{ 
                    scale: 1, 
                    color: "#FFFFFF", 
                    backgroundColor: "#1E90FF", 
                    boxShadow: "0px 0px 10px rgb(50, 8, 203)",
                    width: "200px",
                    height: "200px",
                    y: 0
                }}
                whileInView={{ 
                    scale: 1, 
                    color: "#006400", 
                    backgroundColor: "#DC143C", 
                    boxShadow: "0px 0px 20px rgb(227, 252, 2)",
                    borderRadius: "50%",
                    y: -100
                }}
                viewport={{
                    amount: 0.2,
                }}
                transition={{ 
                    duration: 3
                }}>
                good
            </motion.div>
        </div>

        <div className="btn">
            <motion.button 
                //whileHover={{ scale: 1.2, backgroundColor: "hsl(196, 100%, 50%)", color: "#FFFFFF" }}
                //whileTap={{ scale: 1.2, backgroundColor: "hsl(196, 100%, 50%)", color: "#FFFFFF" }}
                //drag
                //whileDrag={{ scale: 1.2, backgroundColor: "hsl(196, 100%, 50%)", color: "#FFFFFF" }}
                //dragConstraints={{ left: -100, right: 100, top: -100, bottom: 100 }}
                /*
                onHoverStart={() => setHovered(true)}
                onHoverEnd={() => setHovered(false)}
                style={{
                    backgroundColor: hovered ? "hsl(100, 100%, 50%)" : "#DC143C",
                    color: hovered ? "#FFFFFF" : "#000000",
                    scale: hovered ? 0.6 : 1,
                    transition: "0.3s "
                }}
                */
                
                /*
                onTap={() => {setHovered(!hovered), console.log("clicked")}}
                style={{
                    color: hovered? "#00ff" : "#000000",
                }}
                */
                
                /*
                onDrag={() => {setHovered(true), console.log("dragging")}}
                onDragStart={() => {setHovered(true)}}
                onDragEnd={() => {setHovered(false)}}
                //onPan={() => console.log("Panning")}
                style={{
                    backgroundColor: hovered ? "hsl(196, 100%, 50%)" : "#DC143C",
                    color: hovered ? "#FFFFFF" : "#000000",
                    scale: hovered ? 1.2 : 1,
                    transition: "0.3s "
                }}
                */
                
                //style={{background: bg, opacity}}

                >
                Get Started
            </motion.button>
        </div>

        <div>
            <motion.p
                //style={{height: "100px", background: "red", scale: scrollYProgress}}
                //style={{height: "9000px", background: "red", opacity: scrollYProgress}}

                //style={{height: "100px", background: "red", scale: scrollXProgress, width: "600vw"}}
                //style={{height: "9000px", background: "red", opacity: scrollYProgress}}
            >
            </motion.p>
        </div>

        <div style={{height:"50vh"}}></div>
    </div>
  );
}

export default Motion;