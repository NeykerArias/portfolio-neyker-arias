'use client';
import {Canvas,useFrame} from '@react-three/fiber';import {useMemo,useRef} from 'react';import * as THREE from 'three';
function A({rot}:{rot:{x:number;y:number}}){const ref=useRef<THREE.Group>(null);
 const geo=useMemo(()=>{const s=new THREE.Shape();s.moveTo(0,1.35);s.lineTo(.95,-1.1);s.lineTo(.58,-1.1);s.lineTo(0,.42);s.lineTo(-.58,-1.1);s.lineTo(-.95,-1.1);s.closePath();
  const hole=new THREE.Path();hole.moveTo(-.34,-.42);hole.lineTo(.34,-.42);hole.lineTo(.2,-.08);hole.lineTo(-.2,-.08);hole.closePath();s.holes.push(hole);
  return new THREE.ExtrudeGeometry(s,{depth:.42,bevelEnabled:true,bevelThickness:.06,bevelSize:.05,bevelSegments:4})},[]);
 useFrame((state)=>{if(ref.current){ref.current.rotation.y=THREE.MathUtils.lerp(ref.current.rotation.y,rot.y*Math.PI/180,.08);ref.current.rotation.x=THREE.MathUtils.lerp(ref.current.rotation.x,rot.x*Math.PI/180,.08);ref.current.position.y=Math.sin(state.clock.elapsedTime*1.2)*.05}});
 return <group ref={ref}><mesh geometry={geo} position={[0,0,-.21]}><meshStandardMaterial color="#1B3A56" metalness={.75} roughness={.28} envMapIntensity={1.4}/></mesh>
 <mesh rotation={[Math.PI/2.4,0,-.32]}><torusGeometry args={[1.28,.022,16,140]}/><meshStandardMaterial color="#29B6FF" metalness={.8} roughness={.25} emissive="#0B4A63"/></mesh>
 {[[0,1.35],[ -.72,-1.1],[.72,-1.1]].map(([x,y],i)=><mesh key={i} position={[x,y,.28]}><sphereGeometry args={[.085,24,24]}/><meshStandardMaterial color="#67E8F9" emissive="#155E75" metalness={.6} roughness={.2}/></mesh>)}</group>}
export default function Logo3D({rot}:{rot:{x:number;y:number}}){return <Canvas camera={{position:[0,0,3.9],fov:42}} dpr={[1,1.8]} gl={{alpha:true,antialias:true}}>
 <ambientLight intensity={.7}/><directionalLight position={[4,5,6]} intensity={2.4} color="#BFE3FF"/><pointLight position={[-4,-2,3]} intensity={18} color="#29B6FF"/><pointLight position={[3,-3,2]} intensity={8} color="#2563EB"/>
 <A rot={rot}/></Canvas>}
