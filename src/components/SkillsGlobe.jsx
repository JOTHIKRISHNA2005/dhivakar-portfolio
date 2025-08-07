import React, { useEffect, useRef, useState } from "react";
import Globe from "react-globe.gl";
import * as THREE from "three";

const SkillsGlobe = () => {
  const globeRef = useRef();
  const [skills, setSkills] = useState([]);

  useEffect(() => {
    // Fake skill points with lat/lng and logo URLs
    const sampleSkills = [
      { name: "HTML", lat: 40.71, lng: -74.01, img: "/skills/html.png" },
      { name: "CSS", lat: 51.51, lng: -0.13, img: "/skills/css.png" },
      { name: "JavaScript", lat: 35.68, lng: 139.69, img: "/skills/js.png" },
      { name: "React", lat: 48.85, lng: 2.35, img: "/skills/react.png" },
      { name: "Node.js", lat: 37.77, lng: -122.41, img: "/skills/node.png" },
      { name: "Python", lat: -33.86, lng: 151.21, img: "/skills/python.png" },
    ];
    setSkills(sampleSkills);
  }, []);

  useEffect(() => {
    if (globeRef.current) {
      globeRef.current.controls().autoRotate = true;
      globeRef.current.controls().autoRotateSpeed = 0.8;
    }
  }, []);

  return (
    <div style={{ width: "100%", height: "500px" }}>
      <Globe
        ref={globeRef}
        globeImageUrl="//unpkg.com/three-globe/example/img/earth-dark.jpg"
        backgroundColor="rgba(0,0,0,0)"
        htmlElementsData={skills}
        htmlElement={(d) => {
          const el = document.createElement("div");
          el.innerHTML = `<img src="${d.img}" alt="${d.name}" title="${d.name}" style="width:40px;height:40px;border-radius:50%;" />`;
          return el;
        }}
      />
    </div>
  );
};

export default SkillsGlobe;
