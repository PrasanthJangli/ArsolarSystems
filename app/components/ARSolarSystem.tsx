"use client"

import { useEffect, useRef, useState } from "react"
import type { CSSProperties } from "react"
import * as THREE from "three"

type PlanetInfo = {
  name: string
  size: number
  distance: number
  color: string
  texture: string
  orbitSpeed: number
  rotationSpeed: number
  diameter: string
  distanceText: string
  orbitalPeriod: string
  dayLength: string
  moons: string
  description: string
}

const PLANETS: PlanetInfo[] = [
  {
    name: "Mercury",
    size: 1.2,
    distance: 9,
    color: "#aaa49b",
    texture: "2k_mercury.jpg",
    orbitSpeed: 1.6,
    rotationSpeed: 0.8,
    diameter: "4,879 km",
    distanceText: "57.9 million km",
    orbitalPeriod: "88 Earth days",
    dayLength: "58.6 Earth days",
    moons: "0",
    description: "The smallest planet and the closest planet to the Sun. Its surface is covered with craters.",
  },
  {
    name: "Venus",
    size: 1.8,
    distance: 15,
    color: "#e8b879",
    texture: "2k_venus_surface.jpg",
    orbitSpeed: 1.15,
    rotationSpeed: -0.25,
    diameter: "12,104 km",
    distanceText: "108.2 million km",
    orbitalPeriod: "225 Earth days",
    dayLength: "243 Earth days",
    moons: "0",
    description: "Venus has a thick atmosphere and is the hottest planet in our Solar System.",
  },
  {
    name: "Earth",
    size: 2.1,
    distance: 22,
    color: "#1677ff",
    texture: "2k_earth_daymap.jpg",
    orbitSpeed: 0.9,
    rotationSpeed: 1.5,
    diameter: "12,742 km",
    distanceText: "149.6 million km",
    orbitalPeriod: "365.25 days",
    dayLength: "24 hours",
    moons: "1",
    description: "Our home planet. Earth has liquid water on its surface and supports known life.",
  },
  {
    name: "Mars",
    size: 1.6,
    distance: 29,
    color: "#d95735",
    texture: "2k_mars.jpg",
    orbitSpeed: 0.72,
    rotationSpeed: 1.3,
    diameter: "6,779 km",
    distanceText: "227.9 million km",
    orbitalPeriod: "687 Earth days",
    dayLength: "24.6 hours",
    moons: "2",
    description: "The Red Planet has a rocky surface, giant volcanoes and ancient valleys.",
  },
  {
    name: "Jupiter",
    size: 4.2,
    distance: 39,
    color: "#d6a77a",
    texture: "2k_jupiter.jpg",
    orbitSpeed: 0.48,
    rotationSpeed: 2,
    diameter: "139,820 km",
    distanceText: "778.6 million km",
    orbitalPeriod: "11.86 Earth years",
    dayLength: "9.9 hours",
    moons: "95 confirmed",
    description: "The largest planet. Jupiter is a gas giant famous for its Great Red Spot.",
  },
  {
    name: "Saturn",
    size: 3.6,
    distance: 51,
    color: "#e6cc91",
    texture: "2k_saturn.jpg",
    orbitSpeed: 0.36,
    rotationSpeed: 1.7,
    diameter: "116,460 km",
    distanceText: "1.43 billion km",
    orbitalPeriod: "29.45 Earth years",
    dayLength: "About 10.7 hours",
    moons: "274 confirmed",
    description: "A gas giant famous for its spectacular ring system made mostly of ice and rock.",
  },
  {
    name: "Uranus",
    size: 2.7,
    distance: 63,
    color: "#80dce5",
    texture: "2k_uranus.jpg",
    orbitSpeed: 0.26,
    rotationSpeed: 1.2,
    diameter: "50,724 km",
    distanceText: "2.87 billion km",
    orbitalPeriod: "84 Earth years",
    dayLength: "About 17.2 hours",
    moons: "28 known",
    description: "An ice giant that rotates on its side and has a cold blue-green atmosphere.",
  },
  {
    name: "Neptune",
    size: 2.7,
    distance: 75,
    color: "#3159e8",
    texture: "2k_neptune.jpg",
    orbitSpeed: 0.2,
    rotationSpeed: 1.1,
    diameter: "49,244 km",
    distanceText: "4.5 billion km",
    orbitalPeriod: "165 Earth years",
    dayLength: "About 16 hours",
    moons: "16 known",
    description: "The farthest planet from the Sun, known for its deep blue color and strong winds.",
  },
]

const TEXTURE_BASE =
  "https://raw.githubusercontent.com/JiayuanZhu/solar-system-viz/main/textures/"

const SOLAR_SYSTEM_SCALE = 0.030

const SOLAR_QUIZ = [
  {
    question: "Which is the largest planet in our Solar System?",
    options: ["Earth", "Jupiter", "Saturn", "Neptune"],
    answer: 1,
    explanation: "Jupiter is the largest planet in our Solar System.",
  },
  {
    question: "Which planet is known as the Red Planet?",
    options: ["Venus", "Mercury", "Mars", "Uranus"],
    answer: 2,
    explanation: "Mars looks reddish because of iron oxide on its surface.",
  },
  {
    question: "Which planet has the most prominent ring system?",
    options: ["Earth", "Saturn", "Mars", "Mercury"],
    answer: 1,
    explanation: "Saturn is famous for its large and bright ring system.",
  },
  {
    question: "Which planet is our home?",
    options: ["Venus", "Earth", "Jupiter", "Neptune"],
    answer: 1,
    explanation: "Earth is our home planet and the only world known to support life.",
  },
  {
    question: "Which planet is closest to the Sun?",
    options: ["Mercury", "Venus", "Earth", "Mars"],
    answer: 0,
    explanation: "Mercury is the closest planet to the Sun.",
  },
]

function setTextureColorSpace(texture: THREE.Texture) {
  const modernColorSpace = (THREE as any).SRGBColorSpace

  if (modernColorSpace) {
    ;(texture as any).colorSpace = modernColorSpace
  }
}

function createPlanetLabel(name: string) {
  const canvas = document.createElement("canvas")
  canvas.width = 512
  canvas.height = 128

  const context = canvas.getContext("2d")

  if (!context) return null

  context.fillStyle = "rgba(3, 12, 30, 0.85)"
  context.beginPath()
  context.roundRect(12, 12, 488, 104, 22)
  context.fill()

  context.strokeStyle = "rgba(100, 190, 255, 0.8)"
  context.lineWidth = 4
  context.stroke()

  context.fillStyle = "#ffffff"
  context.font = "bold 48px Arial"
  context.textAlign = "center"
  context.textBaseline = "middle"
  context.fillText(name.toUpperCase(), 256, 64)

  const texture = new THREE.CanvasTexture(canvas)
  setTextureColorSpace(texture)

  const material = new THREE.SpriteMaterial({
    map: texture,
    transparent: true,
    depthTest: false,
    depthWrite: false,
  })

  const sprite = new THREE.Sprite(material)
  sprite.scale.set(7, 1.75, 1)
  sprite.renderOrder = 10

  return sprite
}

export default function ARSolarSystem() {
  const containerRef = useRef<HTMLDivElement>(null)
  const mindarRef = useRef<any>(null)
  const disposableRef = useRef<any[]>([])
  const planetMapRef = useRef<Map<string, THREE.Mesh>>(new Map())
  const moonOrbitGroupsRef = useRef<THREE.Group[]>([])

  const pausedRef = useRef(false)
  const speedRef = useRef(1)
  const targetFoundRef = useRef(false)
  const solarGroupRef = useRef<THREE.Group | null>(null)
  const zoomRef = useRef(1)

  // VOICE REFS
  const speechRef = useRef<SpeechSynthesisUtterance | null>(null)
  const speechSupportedRef = useRef(false)

  const [started, setStarted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [status, setStatus] = useState("Ready to start AR")
  const [targetFound, setTargetFound] = useState(false)
  const [zoom, setZoom] = useState(1)

  const [selectedPlanet, setSelectedPlanet] =
    useState<PlanetInfo | null>(null)

  const [paused, setPaused] = useState(false)
  const [speed, setSpeed] = useState(1)

  // VOICE STATE
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [voiceError, setVoiceError] = useState("")

  // QUIZ STATES
  const [quizOpen, setQuizOpen] = useState(false)
  const [quizIndex, setQuizIndex] = useState(0)
  const [quizScore, setQuizScore] = useState(0)
  const [quizAnswer, setQuizAnswer] = useState<number | null>(null)
  const [quizFinished, setQuizFinished] = useState(false)

  // CHECK BROWSER VOICE SUPPORT
  useEffect(() => {
    speechSupportedRef.current =
      typeof window !== "undefined" &&
      "speechSynthesis" in window &&
      "SpeechSynthesisUtterance" in window

    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel()
      }
    }
  }, [])

  // STOP VOICE
  const stopVoice = () => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel()
    }

    speechRef.current = null
    setIsSpeaking(false)
  }

  // PLAY PLANET VOICE EXPLANATION
  const speakPlanet = (planet: PlanetInfo) => {
    if (!speechSupportedRef.current) {
      setVoiceError(
        "Voice explanation is not supported in this browser."
      )
      return
    }

    stopVoice()
    setVoiceError("")

    const explanation =
      `Let's explore ${planet.name}. ` +
      `${planet.description} ` +
      `Its diameter is ${planet.diameter}. ` +
      `It is approximately ${planet.distanceText} from the Sun. ` +
      `It takes ${planet.orbitalPeriod} to complete one orbit around the Sun. ` +
      `One day on ${planet.name} lasts ${planet.dayLength}. ` +
      `It has ${planet.moons} moons. ` +
      `That is an interesting fact about ${planet.name}.`

    const utterance = new SpeechSynthesisUtterance(explanation)

    utterance.lang = "en-US"
    utterance.rate = 0.9
    utterance.pitch = 1
    utterance.volume = 1

    utterance.onstart = () => {
      setIsSpeaking(true)
      setVoiceError("")
    }

    utterance.onend = () => {
      setIsSpeaking(false)
      speechRef.current = null
    }

    utterance.onerror = (event) => {
      setIsSpeaking(false)
      speechRef.current = null

      if (event.error !== "canceled" && event.error !== "interrupted") {
        setVoiceError("Unable to play voice explanation. Please try again.")
      }
    }

    speechRef.current = utterance
    window.speechSynthesis.speak(utterance)
  }

  // STOP VOICE WHEN PLANET CHANGES
  useEffect(() => {
    stopVoice()
    setVoiceError("")
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedPlanet?.name])

  useEffect(() => {
    pausedRef.current = paused
  }, [paused])

  useEffect(() => {
    speedRef.current = speed
  }, [speed])

  // SELECTED PLANET HIGHLIGHT
  useEffect(() => {
    planetMapRef.current.forEach((mesh, name) => {
      const material = mesh.material as THREE.MeshStandardMaterial

      if (material && "emissive" in material) {
        material.emissive.set(
          selectedPlanet?.name === name ? "#4aa8ff" : "#000000"
        )

        material.emissiveIntensity =
          selectedPlanet?.name === name ? 0.8 : 0
      }
    })
  }, [selectedPlanet])

  const disposeObjects = () => {
    disposableRef.current.forEach((item) => {
      item?.dispose?.()
    })

    disposableRef.current = []
    planetMapRef.current.clear()
    moonOrbitGroupsRef.current = []
  }

  // START AR
  const startAR = async () => {
    if (!containerRef.current || mindarRef.current || loading) {
      return
    }

    let mindar: any = null
    const resources: any[] = []

    try {
      setLoading(true)
      setError("")
      setSelectedPlanet(null)
      stopVoice()
      setPaused(false)
      setSpeed(1)

      pausedRef.current = false
      speedRef.current = 1
      targetFoundRef.current = false

      setTargetFound(false)

      zoomRef.current = 1
      setZoom(1)

      setStatus("Loading AR engine...")

      if (!window.isSecureContext) {
        throw new Error("Please use localhost or HTTPS.")
      }

      if (!navigator.mediaDevices?.getUserMedia) {
        throw new Error("Camera is not supported in this browser.")
      }

      const targetResponse = await fetch(
        "/targets/targets.mind",
        {
          method: "HEAD",
          cache: "no-store",
        }
      )

      if (!targetResponse.ok) {
        throw new Error(
          "targets.mind not found inside public/targets/"
        )
      }

      const { MindARThree } = await import(
        "mind-ar/dist/mindar-image-three.prod.js"
      )

      setStatus("Preparing Solar System...")

      mindar = new MindARThree({
        container: containerRef.current,
        imageTargetSrc: "/targets/targets.mind",
      })

      mindarRef.current = mindar

      const { renderer, scene, camera } = mindar

      scene.background = null

      renderer.setClearColor(0x000000, 0)
      renderer.setClearAlpha(0)

      Object.assign(renderer.domElement.style, {
        position: "absolute",
        top: "0",
        left: "0",
        width: "100%",
        height: "100%",
        zIndex: "2",
        background: "transparent",
      })

      // IMAGE TARGET
      const anchor = mindar.addAnchor(0)

      const solarGroup = new THREE.Group()

      anchor.group.add(solarGroup)

      solarGroup.scale.setScalar(SOLAR_SYSTEM_SCALE)
      solarGroup.position.set(0, 0, 0)
      solarGroup.rotation.set(0, 0, 0)

      solarGroupRef.current = solarGroup
      zoomRef.current = 1

      solarGroup.visible = false

      anchor.onTargetFound = () => {
        solarGroup.visible = true
        targetFoundRef.current = true
        setTargetFound(true)

        setStatus(
          "Target detected! Solar System is visible."
        )
      }

      anchor.onTargetLost = () => {
        solarGroup.visible = false
        targetFoundRef.current = false
        setTargetFound(false)

        setSelectedPlanet(null)
        stopVoice()

        setStatus(
          "Target lost. Show the target image again."
        )
      }

      // LIGHTS
      const ambient = new THREE.AmbientLight("#ffffff", 1.3)
      scene.add(ambient)
      resources.push(ambient)

      const sunlight = new THREE.PointLight("#ffffff", 2.5)
      sunlight.position.set(0, 0, 0.15)
      scene.add(sunlight)
      resources.push(sunlight)

      // STARS
      const starPositions: number[] = []

      for (let i = 0; i < 1600; i++) {
        starPositions.push(
          (Math.random() - 0.5) * 180,
          (Math.random() - 0.5) * 150,
          -20
        )
      }

      const starGeometry = new THREE.BufferGeometry()

      starGeometry.setAttribute(
        "position",
        new THREE.Float32BufferAttribute(
          starPositions,
          3
        )
      )

      const starMaterial = new THREE.PointsMaterial({
        color: "#ffffff",
        size: 0.5,
        sizeAttenuation: true,
      })

      const stars = new THREE.Points(
        starGeometry,
        starMaterial
      )

      solarGroup.add(stars)

      resources.push(starGeometry, starMaterial)

      // SUN
      const sunMaterial = new THREE.MeshBasicMaterial({
        color: "#ffae00",
      })

      const sunGeometry = new THREE.SphereGeometry(
        6,
        48,
        48
      )

      const sun = new THREE.Mesh(
        sunGeometry,
        sunMaterial
      )

      solarGroup.add(sun)

      resources.push(sunGeometry, sunMaterial)

      const loader = new THREE.TextureLoader()

      loader.load(
        TEXTURE_BASE + "2k_sun.jpg",
        (texture) => {
          if (!mindarRef.current) {
            texture.dispose()
            return
          }

          setTextureColorSpace(texture)

          sunMaterial.map = texture
          sunMaterial.color.set("#ffffff")
          sunMaterial.needsUpdate = true

          resources.push(texture)
        },
        undefined,
        () => console.warn("Sun texture could not load")
      )

      // SUN GLOW
      const sunGlowGeometry = new THREE.SphereGeometry(
        7.5,
        40,
        40
      )

      const sunGlowMaterial = new THREE.MeshBasicMaterial({
        color: "#ff6500",
        transparent: true,
        opacity: 0.28,
        side: THREE.BackSide,
        depthWrite: false,
      })

      const sunGlow = new THREE.Mesh(
        sunGlowGeometry,
        sunGlowMaterial
      )

      sun.add(sunGlow)

      resources.push(sunGlowGeometry, sunGlowMaterial)

      // ATMOSPHERE
      const atmosphereSettings: Record<
        string,
        { color: string; intensity: number }
      > = {
        Venus: { color: "#ff9c45", intensity: 2.1 },
        Earth: { color: "#229dff", intensity: 2.8 },
        Mars: { color: "#ff7654", intensity: 0.8 },
        Jupiter: { color: "#f2bd8b", intensity: 1.1 },
        Saturn: { color: "#f5d99b", intensity: 1.1 },
        Uranus: { color: "#72eaff", intensity: 1.8 },
        Neptune: { color: "#287bff", intensity: 2.7 },
      }

      const planetGroups: THREE.Group[] = []
      const planetMeshes: THREE.Mesh[] = []
      const moonOrbitGroups: THREE.Group[] = []

      moonOrbitGroupsRef.current = moonOrbitGroups

      // CREATE PLANETS
      PLANETS.forEach((data) => {
        // PLANET ORBIT PATH
        const orbitGeometry = new THREE.RingGeometry(
          data.distance - 0.045,
          data.distance + 0.045,
          160
        )

        const orbitMaterial = new THREE.MeshBasicMaterial({
          color: "#aabbd8",
          transparent: true,
          opacity: 0.48,
          side: THREE.DoubleSide,
          depthWrite: false,
        })

        const orbit = new THREE.Mesh(
          orbitGeometry,
          orbitMaterial
        )

        solarGroup.add(orbit)

        resources.push(orbitGeometry, orbitMaterial)

        // ORBIT PIVOT
        const group = new THREE.Group()

        solarGroup.add(group)
        planetGroups.push(group)

        // PLANET MATERIAL
        const material = new THREE.MeshStandardMaterial({
          color: data.color,
          roughness: 0.85,
          metalness: 0.02,
        })

        const geometry = new THREE.SphereGeometry(
          data.size,
          48,
          48
        )

        const planet = new THREE.Mesh(
          geometry,
          material
        )

        planet.position.x = data.distance
        planet.userData.planetName = data.name

        group.add(planet)

        planetMeshes.push(planet)
        planetMapRef.current.set(data.name, planet)

        resources.push(geometry, material)

        // PLANET TEXTURE
        loader.load(
          TEXTURE_BASE + data.texture,
          (texture) => {
            if (!mindarRef.current) {
              texture.dispose()
              return
            }

            setTextureColorSpace(texture)

            material.map = texture
            material.color.set("#ffffff")
            material.needsUpdate = true

            resources.push(texture)
          },
          undefined,
          () => console.warn(
            "Texture failed:",
            data.texture
          )
        )

        // PLANET LABEL
        const label = createPlanetLabel(data.name)

        if (label) {
          label.position.set(
            0,
            data.size * 1.65,
            0
          )

          planet.add(label)

          if (label.material.map) {
            resources.push(label.material.map)
          }

          resources.push(label.material)
        }

        // EARTH CLOUDS
        if (data.name === "Earth") {
          const cloudMaterial =
            new THREE.MeshStandardMaterial({
              transparent: true,
              opacity: 0.35,
              depthWrite: false,
            })

          const cloudGeometry = new THREE.SphereGeometry(
            data.size * 1.018,
            48,
            48
          )

          const clouds = new THREE.Mesh(
            cloudGeometry,
            cloudMaterial
          )

          planet.add(clouds)

          resources.push(
            cloudGeometry,
            cloudMaterial
          )

          loader.load(
            TEXTURE_BASE + "2k_earth_clouds.jpg",
            (texture) => {
              if (!mindarRef.current) {
                texture.dispose()
                return
              }

              setTextureColorSpace(texture)

              cloudMaterial.map = texture
              cloudMaterial.needsUpdate = true

              resources.push(texture)
            },
            undefined,
            () => console.warn(
              "Earth cloud texture failed"
            )
          )
        }

        // ATMOSPHERE
        const atmosphere = atmosphereSettings[data.name]

        if (atmosphere) {
          const atmosphereGeometry =
            new THREE.SphereGeometry(
              data.size * 1.12,
              40,
              40
            )

          const atmosphereMaterial =
            new THREE.ShaderMaterial({
              uniforms: {
                glowColor: {
                  value: new THREE.Color(
                    atmosphere.color
                  ),
                },
                glowIntensity: {
                  value: atmosphere.intensity,
                },
              },
              vertexShader: `
                varying vec3 vNormal;
                varying vec3 vViewPosition;

                void main() {
                  vNormal = normalize(normalMatrix * normal);

                  vec4 viewPosition =
                    modelViewMatrix * vec4(position, 1.0);

                  vViewPosition = -viewPosition.xyz;

                  gl_Position =
                    projectionMatrix * viewPosition;
                }
              `,
              fragmentShader: `
                uniform vec3 glowColor;
                uniform float glowIntensity;

                varying vec3 vNormal;
                varying vec3 vViewPosition;

                void main() {
                  float viewAngle = max(
                    dot(
                      normalize(vNormal),
                      normalize(vViewPosition)
                    ),
                    0.0
                  );

                  float fresnel = pow(
                    1.0 - viewAngle,
                    2.5
                  );

                  gl_FragColor = vec4(
                    glowColor,
                    fresnel * glowIntensity
                  );
                }
              `,
              side: THREE.BackSide,
              blending: THREE.AdditiveBlending,
              transparent: true,
              depthWrite: false,
            })

          const atmosphereMesh = new THREE.Mesh(
            atmosphereGeometry,
            atmosphereMaterial
          )

          planet.add(atmosphereMesh)

          resources.push(
            atmosphereGeometry,
            atmosphereMaterial
          )
        }

        // SATURN RINGS
        if (data.name === "Saturn") {
          const ringGeometry = new THREE.RingGeometry(
            data.size * 1.25,
            data.size * 2.15,
            128
          )

          const ringMaterial =
            new THREE.MeshStandardMaterial({
              color: "#e8d4a7",
              side: THREE.DoubleSide,
              transparent: true,
              opacity: 0.95,
              roughness: 0.95,
              depthWrite: false,
            })

          const ring = new THREE.Mesh(
            ringGeometry,
            ringMaterial
          )

          ring.rotation.y = -Math.PI / 3
          ring.rotation.x = 0.15

          planet.add(ring)

          resources.push(
            ringGeometry,
            ringMaterial
          )

          const outerGeometry = new THREE.RingGeometry(
            data.size * 2.15,
            data.size * 2.35,
            128
          )

          const outerMaterial = new THREE.MeshBasicMaterial({
            color: "#c5a979",
            transparent: true,
            opacity: 0.5,
            side: THREE.DoubleSide,
            depthWrite: false,
          })

          const outerRing = new THREE.Mesh(
            outerGeometry,
            outerMaterial
          )

          outerRing.rotation.copy(ring.rotation)

          planet.add(outerRing)

          resources.push(
            outerGeometry,
            outerMaterial
          )

          loader.load(
            TEXTURE_BASE + "2k_saturn_ring_alpha.png",
            (texture) => {
              if (!mindarRef.current) {
                texture.dispose()
                return
              }

              ringMaterial.alphaMap = texture
              ringMaterial.needsUpdate = true

              resources.push(texture)
            },
            undefined,
            () => console.warn(
              "Saturn ring texture failed"
            )
          )
        }

        // MOON VISUALIZATION
        const moonDefinitions: Record<
          string,
          {
            name: string
            distance: number
            size: number
            color: string
          }[]
        > = {
          Earth: [
            {
              name: "Moon",
              distance: data.size * 1.75,
              size: 0.34,
              color: "#d8dce5",
            },
          ],
          Jupiter: [
            {
              name: "Io",
              distance: data.size * 1.55,
              size: 0.24,
              color: "#e9c77b",
            },
            {
              name: "Europa",
              distance: data.size * 1.95,
              size: 0.19,
              color: "#d8c9a8",
            },
            {
              name: "Ganymede",
              distance: data.size * 2.35,
              size: 0.31,
              color: "#a99b87",
            },
            {
              name: "Callisto",
              distance: data.size * 2.8,
              size: 0.28,
              color: "#77716b",
            },
          ],
          Saturn: [
            {
              name: "Titan",
              distance: data.size * 1.75,
              size: 0.30,
              color: "#d9ae65",
            },
            {
              name: "Enceladus",
              distance: data.size * 2.25,
              size: 0.16,
              color: "#e8f1f5",
            },
          ],
        }

        const moons = moonDefinitions[data.name]

        if (moons) {
          const moonOrbit = new THREE.Group()

          planet.add(moonOrbit)
          moonOrbitGroups.push(moonOrbit)

          moons.forEach((moonData, moonIndex) => {
            const moonOrbitLineGeometry = new THREE.RingGeometry(
              moonData.distance - 0.012,
              moonData.distance + 0.012,
              64
            )

            const moonOrbitLineMaterial = new THREE.MeshBasicMaterial({
              color: "#cbd5e1",
              transparent: true,
              opacity: 0.32,
              side: THREE.DoubleSide,
              depthWrite: false,
            })

            const moonOrbitLine = new THREE.Mesh(
              moonOrbitLineGeometry,
              moonOrbitLineMaterial
            )

            moonOrbitLine.rotation.x = Math.PI / 2
            moonOrbit.add(moonOrbitLine)

            const moonGeometry = new THREE.SphereGeometry(
              moonData.size,
              20,
              20
            )

            const moonMaterial = new THREE.MeshStandardMaterial({
              color: moonData.color,
              roughness: 0.95,
            })

            const moonMesh = new THREE.Mesh(
              moonGeometry,
              moonMaterial
            )

            moonMesh.position.set(
              moonData.distance,
              moonIndex % 2 === 0 ? 0.08 : -0.08,
              0
            )

            moonMesh.userData.moonName = moonData.name

            moonOrbit.add(moonMesh)

            resources.push(
              moonOrbitLineGeometry,
              moonOrbitLineMaterial,
              moonGeometry,
              moonMaterial
            )
          })
        }
      })

      // START CAMERA AND AR TRACKING
      setStatus("Starting camera and AR tracking...")

      await mindar.start()

      // CAMERA VIDEO
      const video =
        containerRef.current?.querySelector("video")

      if (video) {
        video.setAttribute("playsinline", "true")
        video.muted = true

        Object.assign(video.style, {
          position: "absolute",
          top: "0",
          left: "0",
          width: "100%",
          height: "100%",
          objectFit: "cover",
          zIndex: "1",
          display: "block",
        })
      } else {
        console.warn(
          "MindAR camera video element not found."
        )
      }

      // TRANSPARENT CANVAS
      Object.assign(renderer.domElement.style, {
        position: "absolute",
        top: "0",
        left: "0",
        width: "100%",
        height: "100%",
        background: "transparent",
        zIndex: "2",
      })

      // PLANET CLICK / SELECTION
      const raycaster = new THREE.Raycaster()
      const pointer = new THREE.Vector2()

      const handleCanvasClick = (
        event: PointerEvent
      ) => {
        if (!targetFoundRef.current) return

        const rect =
          renderer.domElement.getBoundingClientRect()

        pointer.x =
          ((event.clientX - rect.left) /
            rect.width) * 2 - 1

        pointer.y =
          -((event.clientY - rect.top) /
            rect.height) * 2 + 1

        raycaster.setFromCamera(pointer, camera)

        const hits = raycaster.intersectObjects(
          planetMeshes,
          false
        )

        if (hits.length > 0) {
          const name =
            hits[0].object.userData.planetName

          const info = PLANETS.find(
            (planet) => planet.name === name
          )

          if (info) {
            setSelectedPlanet(info)
          }
        }
      }

      renderer.domElement.addEventListener(
        "pointerdown",
        handleCanvasClick
      )

      // ANIMATION
      renderer.setAnimationLoop(() => {
        if (!pausedRef.current) {
          const currentSpeed = speedRef.current

          sun.rotation.y += 0.002 * currentSpeed

          stars.rotation.z +=
            0.00015 * currentSpeed

          // PLANET ORBIT
          planetGroups.forEach((group, index) => {
            group.rotation.z +=
              PLANETS[index].orbitSpeed *
              0.0007 *
              currentSpeed
          })

          // PLANET SELF ROTATION
          planetMeshes.forEach((planet, index) => {
            planet.rotation.y +=
              PLANETS[index].rotationSpeed *
              0.002 *
              currentSpeed
          })

          // MOON ORBITS
          moonOrbitGroups.forEach((moonOrbit, index) => {
            moonOrbit.rotation.y +=
              (0.006 + index * 0.0015) * currentSpeed
          })
        }

        renderer.render(scene, camera)
      })

      resources.push({
        dispose: () => {
          renderer.domElement.removeEventListener(
            "pointerdown",
            handleCanvasClick
          )
        },
      })

      disposableRef.current = resources

      setStarted(true)

      setStatus(
        "Camera active. Show your target image to the camera."
      )
    } catch (err: unknown) {
      console.error("AR ERROR:", err)

      const cameraError = err as {
        name?: string
        message?: string
      }

      const cameraErrorMessages: Record<string, string> = {
        NotAllowedError:
          "Camera permission was denied. Allow camera access in your browser settings and try again.",
        PermissionDeniedError:
          "Camera permission was denied. Allow camera access in your browser settings and try again.",
        NotFoundError:
          "No camera was found on this device. Connect or enable a camera and try again.",
        NotReadableError:
          "The camera is busy or unavailable. Close other apps using the camera and try again.",
        OverconstrainedError:
          "The camera does not support the requested settings. Try another camera or browser.",
        SecurityError:
          "Camera access is blocked. Open this page using HTTPS or localhost.",
      }

      setError(
        cameraErrorMessages[cameraError?.name ?? ""] ??
          (cameraError?.message
            ? `${cameraError.name ?? "AR Error"}: ${cameraError.message}`
            : String(err))
      )

      setStatus(
        "Camera or AR setup failed. Check the message above and try again."
      )

      if (mindar) {
        try {
          mindar.renderer?.setAnimationLoop(null)
          await mindar.stop()
        } catch (cleanupError) {
          console.error(
            "AR cleanup error:",
            cleanupError
          )
        }
      }

      resources.forEach((item) => {
        item?.dispose?.()
      })

      mindarRef.current = null
      solarGroupRef.current = null
      planetMapRef.current.clear()
      moonOrbitGroupsRef.current = []
      targetFoundRef.current = false

      setStarted(false)
    } finally {
      setLoading(false)
    }
  }

  // STOP AR
  const stopAR = async () => {
    stopVoice()

    const mindar = mindarRef.current

    targetFoundRef.current = false

    if (mindar) {
      try {
        mindar.renderer?.setAnimationLoop(null)
        await mindar.stop()
      } catch (err) {
        console.error("Stop AR error:", err)
      }
    }

    mindarRef.current = null
    solarGroupRef.current = null

    setTargetFound(false)

    disposeObjects()

    setStarted(false)
    setTargetFound(false)
    setZoom(1)

    zoomRef.current = 1

    setSelectedPlanet(null)

    setQuizOpen(false)
    setQuizAnswer(null)
    setQuizFinished(false)
    setQuizIndex(0)
    setQuizScore(0)

    pausedRef.current = false
    setPaused(false)

    speedRef.current = 1
    setSpeed(1)

    setError("")
    setStatus("AR stopped")
  }

  // CLEANUP
  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel()
      }

      const mindar = mindarRef.current

      if (mindar) {
        mindar.renderer?.setAnimationLoop(null)

        mindar.stop().catch((err: unknown) => {
          console.error("AR cleanup:", err)
        })
      }

      disposeObjects()

      mindarRef.current = null
      solarGroupRef.current = null
      targetFoundRef.current = false
    }
  }, [])

  const selectPlanet = (name: string) => {
    if (!targetFoundRef.current) return

    const info = PLANETS.find(
      (planet) => planet.name === name
    )

    if (info) {
      setSelectedPlanet(info)
    }
  }

  // ZOOM CONTROLS
  const changeZoom = (direction: "in" | "out") => {
    const nextZoom =
      direction === "in"
        ? Math.min(
            2.5,
            Number((zoomRef.current + 0.2).toFixed(2))
          )
        : Math.max(
            0.6,
            Number((zoomRef.current - 0.2).toFixed(2))
          )

    zoomRef.current = nextZoom
    setZoom(nextZoom)

    if (solarGroupRef.current) {
      solarGroupRef.current.scale.setScalar(
        SOLAR_SYSTEM_SCALE * nextZoom
      )
    }
  }

  // MANUAL ROTATION
  const rotateSolarSystem = (
    direction: "left" | "right"
  ) => {
    const group = solarGroupRef.current

    if (!group) return

    group.rotation.y +=
      direction === "left" ? -0.18 : 0.18
  }

  // RESET CONTROLS
  const resetControls = () => {
    setSelectedPlanet(null)
    stopVoice()

    zoomRef.current = 1
    setZoom(1)

    pausedRef.current = false
    setPaused(false)

    speedRef.current = 1
    setSpeed(1)

    if (solarGroupRef.current) {
      solarGroupRef.current.scale.setScalar(
        SOLAR_SYSTEM_SCALE
      )

      solarGroupRef.current.rotation.set(0, 0, 0)
    }
  }

  // QUIZ FUNCTIONS
  const answerQuiz = (optionIndex: number) => {
    if (quizAnswer !== null || quizFinished) return

    setQuizAnswer(optionIndex)

    if (optionIndex === SOLAR_QUIZ[quizIndex].answer) {
      setQuizScore((score) => score + 1)
    }
  }

  const nextQuizQuestion = () => {
    if (quizIndex < SOLAR_QUIZ.length - 1) {
      setQuizIndex((index) => index + 1)
      setQuizAnswer(null)
    } else {
      setQuizFinished(true)
    }
  }

  const resetQuiz = () => {
    setQuizIndex(0)
    setQuizScore(0)
    setQuizAnswer(null)
    setQuizFinished(false)
  }

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100vh",
        overflow: "hidden",
        background: "#02030c",
        color: "white",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <style>{`
        @keyframes scanLine {
          0%, 100% {
            transform: translateY(-58px);
            opacity: 0.45;
          }

          50% {
            transform: translateY(58px);
            opacity: 1;
          }
        }
      `}</style>

      {/* CAMERA AND 3D CANVAS */}
      <div
        ref={containerRef}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          overflow: "hidden",
          background: "transparent",
          zIndex: 1,
        }}
      />

      {/* HEADING */}
      <div
        style={{
          position: "absolute",
          top: 18,
          left: 0,
          width: "100%",
          textAlign: "center",
          zIndex: 5,
          pointerEvents: "none",
          textShadow: "0 0 18px #168cff",
        }}
      >
        <h1
          style={{
            margin: 0,
            fontSize: "clamp(24px, 5vw, 42px)",
            letterSpacing: 4,
          }}
        >
          SOLAR SYSTEM AR
        </h1>

        <p
          style={{
            color: "#b8d8ff",
            fontSize: 12,
          }}
        >
          Explore the universe in augmented reality
        </p>
      </div>

      {/* START / STOP */}
      <div
        style={{
          position: "absolute",
          top: 105,
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 20,
        }}
      >
        {!started ? (
          <button
            onClick={startAR}
            disabled={loading}
            style={buttonStyle("#087cff")}
          >
            {loading
              ? "Starting AR..."
              : "Start AR Camera"}
          </button>
        ) : (
          <button
            onClick={stopAR}
            style={buttonStyle("#dc2626")}
          >
            Stop AR
          </button>
        )}
      </div>

      {/* QUIZ BUTTON */}
      {started && (
        <div
          style={{
            position: "absolute",
            top: 108,
            right: 14,
            zIndex: 21,
          }}
        >
          <button
            onClick={() => {
              setQuizOpen((open) => !open)

              if (!quizOpen) {
                resetQuiz()
              }
            }}
            style={buttonStyle("#6d28d9")}
          >
            {quizOpen ? "Close Quiz" : "Solar Quiz"}
          </button>
        </div>
      )}

      {/* PLANET SELECTOR */}
      {started && (
        <div
          style={{
            position: "absolute",
            top: 165,
            left: 12,
            zIndex: 15,
            display: "flex",
            flexDirection: "column",
            gap: 5,
            padding: 9,
            borderRadius: 12,
            border: "1px solid #ffffff35",
            background: "rgba(3, 12, 30, 0.85)",
            maxHeight: "55vh",
            overflowY: "auto",
          }}
        >
          <span
            style={{
              fontSize: 9,
              color: "#8fcaff",
              letterSpacing: 1,
            }}
          >
            PLANETS
          </span>

          {PLANETS.map((planet) => (
            <button
              key={planet.name}
              onClick={() => selectPlanet(planet.name)}
              style={{
                padding: "7px 9px",
                minWidth: 90,
                textAlign: "left",
                borderRadius: 7,
                border: "1px solid #ffffff25",
                background:
                  selectedPlanet?.name === planet.name
                    ? "#174b78"
                    : "#ffffff10",
                color: "white",
                fontSize: 11,
                cursor: "pointer",
              }}
            >
              <span style={{ color: planet.color }}>
                ●{" "}
              </span>

              {planet.name}
            </button>
          ))}
        </div>
      )}

      {/* PLANET INFORMATION */}
      {selectedPlanet && started && (
        <div
          style={{
            position: "absolute",
            top: 165,
            right: 12,
            zIndex: 15,
            width: "min(290px, calc(100vw - 135px))",
            maxHeight: "55vh",
            overflowY: "auto",
            padding: 14,
            borderRadius: 14,
            border: "1px solid #5b9acb88",
            background: "rgba(5, 15, 32, 0.94)",
            backdropFilter: "blur(12px)",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
            }}
          >
            <span
              style={{
                color: "#80c8ff",
                fontSize: 10,
              }}
            >
              PLANET INFORMATION
            </span>

            <button
              onClick={() => {
                stopVoice()
                setSelectedPlanet(null)
              }}
              aria-label="Close planet information"
              style={{
                background: "transparent",
                color: "white",
                border: 0,
                fontSize: 22,
                cursor: "pointer",
              }}
            >
              ×
            </button>
          </div>

          <h2
            style={{
              color: selectedPlanet.color,
              fontSize: 24,
              margin: "10px 0",
            }}
          >
            {selectedPlanet.name}
          </h2>

          <p
            style={{
              color: "#c4d0e2",
              fontSize: 12,
              lineHeight: 1.6,
            }}
          >
            {selectedPlanet.description}
          </p>

          {/* VOICE EXPLANATION CONTROLS */}
          <div
            style={{
              display: "flex",
              gap: 8,
              margin: "12px 0",
            }}
          >
            <button
              onClick={() => speakPlanet(selectedPlanet)}
              disabled={isSpeaking}
              style={{
                ...buttonStyle("#087cff"),
                flex: 1,
                padding: "10px 8px",
                fontSize: 11,
                opacity: isSpeaking ? 0.55 : 1,
                cursor: isSpeaking ? "not-allowed" : "pointer",
              }}
            >
              {isSpeaking ? "🔊 Speaking..." : "🔊 Listen Explanation"}
            </button>

            <button
              onClick={stopVoice}
              disabled={!isSpeaking}
              style={{
                ...buttonStyle("#dc2626"),
                padding: "10px 12px",
                fontSize: 11,
                opacity: isSpeaking ? 1 : 0.45,
                cursor: isSpeaking ? "pointer" : "not-allowed",
              }}
            >
              ■ Stop
            </button>
          </div>

          {voiceError && (
            <p
              style={{
                color: "#fca5a5",
                fontSize: 10,
                margin: "5px 0 10px",
              }}
            >
              {voiceError}
            </p>
          )}

          {[
            ["DIAMETER", selectedPlanet.diameter],
            ["FROM SUN", selectedPlanet.distanceText],
            ["ORBITAL PERIOD", selectedPlanet.orbitalPeriod],
            ["DAY LENGTH", selectedPlanet.dayLength],
            ["KNOWN MOONS", selectedPlanet.moons],
          ].map(([label, value]) => (
            <div
              key={label}
              style={{
                padding: "7px 0",
                borderBottom: "1px solid #ffffff18",
              }}
            >
              <div
                style={{
                  color: "#8da8c8",
                  fontSize: 9,
                }}
              >
                {label}
              </div>

              <div
                style={{
                  color: "white",
                  fontSize: 12,
                }}
              >
                {value}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ZOOM AND ROTATION CONTROLS */}
      {started && targetFound && (
        <div
          style={{
            position: "absolute",
            bottom: 132,
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 20,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexWrap: "wrap",
            gap: 7,
            width: "min(94%, 430px)",
            padding: 9,
            borderRadius: 13,
            border: "1px solid #ffffff35",
            background: "rgba(3, 12, 30, 0.92)",
            backdropFilter: "blur(10px)",
          }}
        >
          <button
            onClick={() => changeZoom("out")}
            style={smallButtonStyle}
            aria-label="Zoom out"
          >
            − Zoom
          </button>

          <span
            style={{
              color: "#9bd7ff",
              fontSize: 10,
              minWidth: 38,
              textAlign: "center",
            }}
          >
            {Math.round(zoom * 100)}%
          </span>

          <button
            onClick={() => changeZoom("in")}
            style={smallButtonStyle}
            aria-label="Zoom in"
          >
            + Zoom
          </button>

          <button
            onClick={() => rotateSolarSystem("left")}
            style={smallButtonStyle}
            aria-label="Rotate left"
          >
            ↶ Rotate
          </button>

          <button
            onClick={() => rotateSolarSystem("right")}
            style={smallButtonStyle}
            aria-label="Rotate right"
          >
            Rotate ↷
          </button>
        </div>
      )}

      {/* ANIMATION CONTROLS */}
      {started && targetFound && (
        <div
          style={{
            position: "absolute",
            bottom: 75,
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 20,
            display: "flex",
            alignItems: "center",
            gap: 7,
            padding: 9,
            borderRadius: 12,
            border: "1px solid #ffffff30",
            background: "rgba(3, 12, 30, 0.9)",
          }}
        >
          <button
            onClick={() => {
              const nextPaused = !pausedRef.current

              pausedRef.current = nextPaused
              setPaused(nextPaused)
            }}
            style={smallButtonStyle}
            aria-label={
              paused
                ? "Resume planet animation"
                : "Pause planet animation"
            }
          >
            {paused ? "▶ Resume" : "Ⅱ Pause"}
          </button>

          <button
            onClick={() => {
              const nextSpeed = Math.max(
                0.25,
                speedRef.current / 2
              )

              speedRef.current = nextSpeed
              setSpeed(nextSpeed)
            }}
            style={smallButtonStyle}
          >
            −
          </button>

          <span
            style={{
              color: "#80c8ff",
              fontSize: 11,
              minWidth: 30,
              textAlign: "center",
            }}
          >
            {speed}x
          </span>

          <button
            onClick={() => {
              const nextSpeed = Math.min(
                4,
                speedRef.current * 2
              )

              speedRef.current = nextSpeed
              setSpeed(nextSpeed)
            }}
            style={smallButtonStyle}
          >
            +
          </button>

          <button
            onClick={resetControls}
            style={smallButtonStyle}
            aria-label="Reset zoom, rotation and animation"
          >
            Reset
          </button>
        </div>
      )}

      {/* CAMERA SCANNING GUIDE */}
      {started && !targetFound && !error && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 10,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            pointerEvents: "none",
            padding: 24,
          }}
        >
          <div
            style={{
              width: "min(72vw, 360px)",
              textAlign: "center",
            }}
          >
            <div
              style={{
                position: "relative",
                width: "100%",
                aspectRatio: "1 / 0.72",
                border: "2px solid rgba(80, 190, 255, 0.95)",
                borderRadius: 22,
                boxShadow:
                  "0 0 22px rgba(0, 145, 255, 0.38), inset 0 0 22px rgba(0, 145, 255, 0.12)",
                background: "rgba(0, 30, 65, 0.08)",
              }}
            >
              {[
                {
                  top: -2,
                  left: -2,
                  borderTop: "5px solid #72d7ff",
                  borderLeft: "5px solid #72d7ff",
                },
                {
                  top: -2,
                  right: -2,
                  borderTop: "5px solid #72d7ff",
                  borderRight: "5px solid #72d7ff",
                },
                {
                  bottom: -2,
                  left: -2,
                  borderBottom: "5px solid #72d7ff",
                  borderLeft: "5px solid #72d7ff",
                },
                {
                  bottom: -2,
                  right: -2,
                  borderBottom: "5px solid #72d7ff",
                  borderRight: "5px solid #72d7ff",
                },
              ].map((corner, index) => (
                <div
                  key={index}
                  style={{
                    position: "absolute",
                    width: 28,
                    height: 28,
                    ...corner,
                    borderRadius: 4,
                  }}
                />
              ))}

              <div
                style={{
                  position: "absolute",
                  left: "7%",
                  right: "7%",
                  top: "50%",
                  height: 2,
                  background:
                    "linear-gradient(90deg, transparent, #6ed7ff, transparent)",
                  boxShadow: "0 0 12px #35bfff",
                  animation: "scanLine 2s ease-in-out infinite",
                }}
              />

              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#c9efff",
                  fontSize: 12,
                  letterSpacing: 1,
                  textShadow: "0 0 10px #008cff",
                }}
              >
                ALIGN IMAGE INSIDE FRAME
              </div>
            </div>

            <p
              style={{
                margin: "18px 0 5px",
                color: "white",
                fontSize: 15,
                fontWeight: 700,
                textShadow: "0 2px 10px #000",
              }}
            >
              Searching for target image...
            </p>

            <p
              style={{
                margin: 0,
                color: "#c5dfff",
                fontSize: 12,
                lineHeight: 1.5,
                textShadow: "0 2px 8px #000",
              }}
            >
              Move your camera slowly and keep the complete
              Solar System image in view.
            </p>
          </div>
        </div>
      )}

      {/* TARGET DETECTED FEEDBACK */}
      {started && targetFound && (
        <div
          style={{
            position: "absolute",
            top: 150,
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 18,
            padding: "9px 15px",
            borderRadius: 30,
            border: "1px solid rgba(74, 222, 128, 0.65)",
            background: "rgba(5, 55, 35, 0.88)",
            color: "#bbf7d0",
            fontSize: 12,
            fontWeight: 700,
            boxShadow: "0 0 18px rgba(34, 197, 94, 0.2)",
            pointerEvents: "none",
            whiteSpace: "nowrap",
          }}
        >
          ✓ TARGET DETECTED · SOLAR SYSTEM ACTIVE
        </div>
      )}

      {/* STATUS */}
      <div
        style={{
          position: "absolute",
          bottom: 20,
          left: "50%",
          transform: "translateX(-50%)",
          width: "85%",
          maxWidth: 500,
          padding: 12,
          borderRadius: 10,
          background: targetFound
            ? "rgba(5, 55, 35, 0.88)"
            : "rgba(0,0,0,0.82)",
          border: targetFound
            ? "1px solid #4ade8070"
            : "1px solid #ffffff30",
          color: "white",
          textAlign: "center",
          fontSize: 12,
          zIndex: 20,
        }}
      >
        {status}
      </div>

      {/* INTERACTIVE SOLAR SYSTEM QUIZ */}
      {quizOpen && started && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 40,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 18,
            background: "rgba(0, 5, 18, 0.72)",
            backdropFilter: "blur(5px)",
          }}
        >
          <div
            style={{
              width: "min(460px, 100%)",
              maxHeight: "80vh",
              overflowY: "auto",
              padding: 22,
              borderRadius: 18,
              border: "1px solid #60a5fa88",
              background: "linear-gradient(145deg, #071a35, #10102d)",
              boxShadow: "0 18px 60px #0009",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 12,
              }}
            >
              <div>
                <div
                  style={{
                    color: "#93c5fd",
                    fontSize: 10,
                    letterSpacing: 2,
                  }}
                >
                  KNOW YOUR UNIVERSE
                </div>

                <h2
                  style={{
                    margin: "5px 0 0",
                    fontSize: 22,
                  }}
                >
                  Solar System Quiz
                </h2>
              </div>

              <button
                onClick={() => setQuizOpen(false)}
                aria-label="Close quiz"
                style={{
                  ...smallButtonStyle,
                  fontSize: 20,
                }}
              >
                ×
              </button>
            </div>

            {quizFinished ? (
              <div
                style={{
                  textAlign: "center",
                  padding: "28px 5px 10px",
                }}
              >
                <div style={{ fontSize: 48 }}>🏆</div>

                <h3
                  style={{
                    fontSize: 24,
                    margin: "12px 0",
                  }}
                >
                  Quiz completed!
                </h3>

                <p
                  style={{
                    color: "#bfdbfe",
                    fontSize: 16,
                  }}
                >
                  Your score:{" "}
                  <strong>
                    {quizScore} / {SOLAR_QUIZ.length}
                  </strong>
                </p>

                <p
                  style={{
                    color: "#a9bdd7",
                    fontSize: 12,
                  }}
                >
                  {quizScore === SOLAR_QUIZ.length
                    ? "Excellent! You are a Solar System expert."
                    : "Great effort! Try again to improve your score."}
                </p>

                <button
                  onClick={resetQuiz}
                  style={buttonStyle("#087cff")}
                >
                  Try Again
                </button>
              </div>
            ) : (
              <div style={{ marginTop: 22 }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    color: "#93c5fd",
                    fontSize: 11,
                    marginBottom: 9,
                  }}
                >
                  <span>
                    QUESTION {quizIndex + 1} OF {SOLAR_QUIZ.length}
                  </span>

                  <span>SCORE: {quizScore}</span>
                </div>

                <div
                  style={{
                    height: 5,
                    borderRadius: 5,
                    background: "#ffffff20",
                    overflow: "hidden",
                    marginBottom: 20,
                  }}
                >
                  <div
                    style={{
                      height: "100%",
                      width: `${
                        ((quizIndex + 1) / SOLAR_QUIZ.length) * 100
                      }%`,
                      background: "#38bdf8",
                    }}
                  />
                </div>

                <h3
                  style={{
                    fontSize: 18,
                    lineHeight: 1.5,
                    marginBottom: 18,
                  }}
                >
                  {SOLAR_QUIZ[quizIndex].question}
                </h3>

                <div
                  style={{
                    display: "grid",
                    gap: 9,
                  }}
                >
                  {SOLAR_QUIZ[quizIndex].options.map(
                    (option, index) => {
                      const isCorrect =
                        index === SOLAR_QUIZ[quizIndex].answer

                      const isChosen = quizAnswer === index

                      return (
                        <button
                          key={option}
                          onClick={() => answerQuiz(index)}
                          disabled={quizAnswer !== null}
                          style={{
                            padding: "12px 14px",
                            textAlign: "left",
                            borderRadius: 10,
                            border:
                              isCorrect && quizAnswer !== null
                                ? "1px solid #4ade80"
                                : isChosen
                                  ? "1px solid #f87171"
                                  : "1px solid #ffffff30",
                            background:
                              isCorrect && quizAnswer !== null
                                ? "#14532d"
                                : isChosen
                                  ? "#7f1d1d"
                                  : "#ffffff0d",
                            color: "white",
                            cursor:
                              quizAnswer !== null
                                ? "default"
                                : "pointer",
                            fontSize: 13,
                          }}
                        >
                          {String.fromCharCode(65 + index)}. {option}

                          {quizAnswer !== null && isCorrect
                            ? " ✓"
                            : ""}

                          {isChosen && !isCorrect
                            ? " ✕"
                            : ""}
                        </button>
                      )
                    }
                  )}
                </div>

                {quizAnswer !== null && (
                  <div
                    style={{
                      marginTop: 15,
                      padding: 12,
                      borderRadius: 10,
                      background: "#ffffff10",
                      color: "#dbeafe",
                      fontSize: 12,
                      lineHeight: 1.5,
                    }}
                  >
                    <strong
                      style={{
                        color:
                          quizAnswer ===
                          SOLAR_QUIZ[quizIndex].answer
                            ? "#86efac"
                            : "#fca5a5",
                      }}
                    >
                      {quizAnswer === SOLAR_QUIZ[quizIndex].answer
                        ? "Correct answer!"
                        : "Not quite. The correct answer is " +
                          SOLAR_QUIZ[quizIndex].options[
                            SOLAR_QUIZ[quizIndex].answer
                          ] +
                          "."}
                    </strong>

                    <div style={{ marginTop: 5 }}>
                      {SOLAR_QUIZ[quizIndex].explanation}
                    </div>
                  </div>
                )}

                {quizAnswer !== null && (
                  <button
                    onClick={nextQuizQuestion}
                    style={{
                      ...buttonStyle("#087cff"),
                      width: "100%",
                      marginTop: 16,
                    }}
                  >
                    {quizIndex === SOLAR_QUIZ.length - 1
                      ? "View Results"
                      : "Next Question"}
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ERROR */}
      {error && (
        <div
          style={{
            position: "absolute",
            top: 155,
            left: "50%",
            transform: "translateX(-50%)",
            width: "85%",
            maxWidth: 600,
            padding: 12,
            borderRadius: 10,
            background: "#b91c1c",
            color: "white",
            textAlign: "center",
            fontSize: 12,
            zIndex: 30,
            overflowWrap: "anywhere",
          }}
        >
          <strong>AR Error: </strong>
          {error}
        </div>
      )}
    </div>
  )
}

function buttonStyle(
  background: string
): CSSProperties {
  return {
    padding: "13px 25px",
    background,
    color: "#fff",
    border: "none",
    borderRadius: 10,
    fontSize: 14,
    fontWeight: "bold",
    cursor: "pointer",
    whiteSpace: "nowrap",
  }
}

const smallButtonStyle: CSSProperties = {
  padding: "8px 10px",
  borderRadius: 7,
  border: "1px solid #ffffff35",
  background: "#15334f",
  color: "white",
  fontSize: 10,
  cursor: "pointer",
  whiteSpace: "nowrap",
}