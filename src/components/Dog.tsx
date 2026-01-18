"use client"
import React, {useEffect} from 'react'
import * as THREE from 'three'
import { useThree } from '@react-three/fiber'
import { OrbitControls, useGLTF, useTexture, useAnimations } from '@react-three/drei'


const Dog = () => {

    const model = useGLTF('/models/dog.drc.glb')
    useThree(({camera, scene, gl})=>{
        camera.position.z = 0.55
        gl.toneMapping = THREE.ReinhardToneMapping
        gl.outputColorSpace = THREE.SRGBColorSpace
    })

    const {actions} = useAnimations(model.animations, model.scene)

    useEffect(()=>{
        actions["Take 001"].play()
    }, [actions])

    const textures = useTexture({
        normalMap: '/dog_normals.jpg',
        sampleMatcap: '/matcap/mat-2.png'
    })

    textures.normalMap.flipY = false
    textures.sampleMatcap.colorSpace = THREE.SRGBColorSpace

    model.scene.traverse((child)=>{
        // @ts-ignore
        if(child.name.includes("DOG")){
            child.material = new THREE.MeshMatcapMaterial({
                normalMap: textures.normalMap,
                matcap: textures.sampleMatcap
            })
        }
    })


    return (
        <>
            <primitive object={model.scene} position={[0.25, -0.55, 0]} rotation={[0, Math.PI/3.9, 0]} />
            <directionalLight color={'white'} position={[0,5,5]} intensity={10} />
            <OrbitControls />
        </>
    )
}

export default Dog
