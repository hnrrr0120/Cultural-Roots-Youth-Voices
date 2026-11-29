import { useMemo } from 'react';
import * as THREE from 'three';

function finalizeGeometry<T extends THREE.BufferGeometry>(geo: T): T {
  geo.computeVertexNormals();
  geo.computeBoundingBox();
  geo.computeBoundingSphere();
  return geo;
}

function createLatheProfile(
  pts: Array<[number, number]>,
  segments = 28
): THREE.LatheGeometry {
  const vecs = pts.map(([r, y]) => new THREE.Vector2(r, y));
  return finalizeGeometry(new THREE.LatheGeometry(vecs, segments));
}

function createExtrudedSleeve(
  shapePts: Array<[number, number]>,
  depth = 0.055
): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(shapePts[0][0], shapePts[0][1]);
  for (let i = 1; i < shapePts.length; i++) {
    shape.lineTo(shapePts[i][0], shapePts[i][1]);
  }
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.015,
    bevelSize: 0.014,
    bevelSegments: 2,
  });
  geo.translate(0, 0, -depth * 0.5);
  return finalizeGeometry(geo);
}

function createCurvedSleeve(
  curvePts: Array<[number, number, number]>,
  radius = 0.068
): THREE.TubeGeometry {
  const curve = new THREE.CatmullRomCurve3(
    curvePts.map(([x, y, z]) => new THREE.Vector3(x, y, z))
  );
  return finalizeGeometry(new THREE.TubeGeometry(curve, 16, radius, 12, false));
}

/** Shared antique-bronze museum dress-form stand */
function MuseumMannequinStand() {
  return (
    <group>
      {/* Brushed bronze circular floor base */}
      <mesh position={[0, 0.015, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.17, 0.19, 0.03, 24]} />
        <meshStandardMaterial color="#8d7248" roughness={0.34} metalness={0.78} />
      </mesh>
      {/* Inner support shaft */}
      <mesh position={[0, 0.68, 0]}>
        <cylinderGeometry args={[0.018, 0.022, 1.32, 12]} />
        <meshStandardMaterial color="#2a231e" roughness={0.42} metalness={0.65} />
      </mesh>
      {/* Linen neck cap & bronze finial */}
      <mesh position={[0, 1.36, 0]} castShadow>
        <cylinderGeometry args={[0.044, 0.056, 0.09, 16]} />
        <meshStandardMaterial color="#cfc4b0" roughness={0.78} />
      </mesh>
      <mesh position={[0, 1.425, 0]}>
        <sphereGeometry args={[0.028, 14, 14]} />
        <meshStandardMaterial color="#c9a55d" roughness={0.28} metalness={0.82} />
      </mesh>
    </group>
  );
}

/**
 * 1. CHINA: Ming-style Hanfu (明制汉服 · 袄裙)
 * Long vermilion brocade Ao tunic with standing collar & wide Pipa sleeves,
 * over a pleated indigo-and-gold Mamianqun (horse-face) skirt and jade pendant.
 */
export function MingHanfuGarment() {
  const geos = useMemo(() => {
    const skirtGeo = createLatheProfile(
      [
        [0.125, 0.78],
        [0.155, 0.64],
        [0.205, 0.44],
        [0.245, 0.24],
        [0.275, 0.04],
      ],
      32
    );

    const tunicGeo = createLatheProfile(
      [
        [0.165, 0.54],
        [0.15, 0.68],
        [0.132, 0.84],
        [0.14, 1.06],
        [0.145, 1.24],
        [0.068, 1.33],
      ],
      28
    );

    // Wide bell-shaped Ming Pipa sleeve silhouette (extruded symmetric wing)
    const pipaSleeve = createExtrudedSleeve(
      [
        [0.0, 0.04],
        [0.18, -0.02],
        [0.29, -0.22],
        [0.24, -0.44],
        [0.11, -0.46],
        [0.03, -0.26],
      ],
      0.065
    );

    const sashCurve = createCurvedSleeve(
      [
        [-0.08, 0.82, 0.13],
        [0.0, 0.79, 0.15],
        [0.08, 0.82, 0.13],
      ],
      0.016
    );

    return { skirtGeo, tunicGeo, pipaSleeve, sashCurve };
  }, []);

  const pleatAngles = useMemo(
    () => [-1.35, -1.05, -0.75, 0.75, 1.05, 1.35, 2.0, 2.35, -2.35, -2.0],
    []
  );

  return (
    <group>
      <MuseumMannequinStand />

      {/* Mamianqun (Horse-face pleated skirt) */}
      <mesh geometry={geos.skirtGeo} castShadow receiveShadow>
        <meshPhysicalMaterial
          color="#243a47"
          roughness={0.48}
          metalness={0.08}
          sheen={0.75}
          sheenColor="#7da3b8"
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Side vertical pleats */}
      {pleatAngles.map((ang, idx) => (
        <mesh
          key={`pleat-${idx}`}
          position={[Math.sin(ang) * 0.21, 0.4, Math.cos(ang) * 0.21]}
          rotation={[0.14 * Math.cos(ang), ang, -0.14 * Math.sin(ang)]}
        >
          <boxGeometry args={[0.014, 0.68, 0.028]} />
          <meshStandardMaterial color="#1a2c37" roughness={0.52} />
        </mesh>
      ))}

      {/* Front Imperial Gold Mamian (flat front apron panel) */}
      <mesh position={[0, 0.36, 0.195]} rotation={[-0.18, 0, 0]} castShadow>
        <boxGeometry args={[0.145, 0.62, 0.022]} />
        <meshPhysicalMaterial
          color="#d9be83"
          roughness={0.42}
          sheen={0.8}
          sheenColor="#fff1c4"
        />
      </mesh>
      {/* Embroidered crimson lower hem border on Mamianqun */}
      <mesh position={[0, 0.1, 0.242]} rotation={[-0.18, 0, 0]}>
        <boxGeometry args={[0.155, 0.09, 0.024]} />
        <meshStandardMaterial color="#8f2922" roughness={0.45} />
      </mesh>

      {/* Ming Vermilion Brocade Chang'ao (Long upper robe) */}
      <mesh geometry={geos.tunicGeo} castShadow receiveShadow>
        <meshPhysicalMaterial
          color="#9e2f26"
          roughness={0.4}
          metalness={0.06}
          sheen={0.85}
          sheenColor="#f2b68a"
        />
      </mesh>

      {/* Crisp Ivory White Ming Liling (Standing Collar) & Gold Clasp */}
      <mesh position={[0, 1.325, 0.005]}>
        <cylinderGeometry args={[0.068, 0.074, 0.055, 20]} />
        <meshStandardMaterial color="#f2ece0" roughness={0.48} />
      </mesh>
      {/* Front center placket trim */}
      <mesh position={[0, 1.04, 0.144]}>
        <boxGeometry args={[0.032, 0.5, 0.012]} />
        <meshStandardMaterial color="#f2ece0" roughness={0.48} />
      </mesh>
      {/* Twin Golden Zimu-kou (cloud buttons) */}
      {[1.25, 1.15].map((by, idx) => (
        <mesh key={`btn-${idx}`} position={[0, by, 0.152]}>
          <sphereGeometry args={[0.012, 10, 10]} />
          <meshStandardMaterial color="#e0b662" roughness={0.25} metalness={0.88} />
        </mesh>
      ))}

      {/* Characteristic Wide Ming Pipa Sleeves (Left & Right) */}
      <group position={[-0.12, 1.24, 0]} scale={[-1, 1, 1]}>
        <mesh geometry={geos.pipaSleeve} castShadow>
          <meshPhysicalMaterial
            color="#9e2f26"
            roughness={0.42}
            sheen={0.85}
            sheenColor="#f2b68a"
          />
        </mesh>
        {/* White silk cuff trim */}
        <mesh position={[0.175, -0.435, 0]} rotation={[0, 0, -0.15]}>
          <boxGeometry args={[0.145, 0.042, 0.09]} />
          <meshStandardMaterial color="#f2ece0" roughness={0.46} />
        </mesh>
      </group>
      <group position={[0.12, 1.24, 0]}>
        <mesh geometry={geos.pipaSleeve} castShadow>
          <meshPhysicalMaterial
            color="#9e2f26"
            roughness={0.42}
            sheen={0.85}
            sheenColor="#f2b68a"
          />
        </mesh>
        <mesh position={[0.175, -0.435, 0]} rotation={[0, 0, -0.15]}>
          <boxGeometry args={[0.145, 0.042, 0.09]} />
          <meshStandardMaterial color="#f2ece0" roughness={0.46} />
        </mesh>
      </group>

      {/* Gold Waist Cord & Celadon Yupei Jade Pendant */}
      <mesh geometry={geos.sashCurve}>
        <meshStandardMaterial color="#dfc078" roughness={0.35} metalness={0.5} />
      </mesh>
      <mesh position={[0.085, 0.68, 0.15]} rotation={[0, 0, 0]}>
        <cylinderGeometry args={[0.028, 0.028, 0.012, 18]} />
        <meshPhysicalMaterial color="#87c4ae" roughness={0.18} clearcoat={0.85} />
      </mesh>
    </group>
  );
}

/**
 * 2. JAPAN: Japanese Kimono (着物 · 振袖)
 * Straight columnar indigo silk silhouette with hanging rectangular Tamoto sleeves,
 * crisp left-over-right white Han-eri collar, crimson lining peek, and gold Obi sash.
 */
export function JapaneseKimonoGarment() {
  const geos = useMemo(() => {
    const bodyGeo = createLatheProfile(
      [
        [0.165, 0.04],
        [0.158, 0.35],
        [0.145, 0.7],
        [0.138, 1.02],
        [0.142, 1.24],
        [0.068, 1.32],
      ],
      28
    );

    const hemBandGeo = createLatheProfile(
      [
        [0.169, 0.045],
        [0.163, 0.25],
      ],
      28
    );

    // Classic rectangular hanging Kimono Tamoto sleeve with gently rounded lower corner
    const tamotoSleeve = createExtrudedSleeve(
      [
        [0.0, 0.04],
        [0.24, 0.04],
        [0.25, -0.46],
        [0.21, -0.52],
        [0.03, -0.52],
        [0.01, -0.22],
      ],
      0.048
    );

    return { bodyGeo, hemBandGeo, tamotoSleeve };
  }, []);

  return (
    <group>
      <MuseumMannequinStand />

      {/* Midnight Indigo Kimono Column Body */}
      <mesh geometry={geos.bodyGeo} castShadow receiveShadow>
        <meshPhysicalMaterial
          color="#1d2c42"
          roughness={0.38}
          metalness={0.08}
          sheen={0.85}
          sheenColor="#97bddb"
        />
      </mesh>

      {/* Gold-and-Sakura Suso-moyo Decorative Hem */}
      <mesh geometry={geos.hemBandGeo}>
        <meshPhysicalMaterial
          color="#c78374"
          roughness={0.42}
          sheen={0.75}
          sheenColor="#f3d29c"
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Left-over-Right White Han-eri V-Collar */}
      <mesh position={[-0.025, 1.2, 0.118]} rotation={[0.16, 0, -0.34]}>
        <boxGeometry args={[0.03, 0.23, 0.018]} />
        <meshStandardMaterial color="#f6f1e7" roughness={0.46} />
      </mesh>
      <mesh position={[0.025, 1.2, 0.112]} rotation={[0.16, 0, 0.34]}>
        <boxGeometry args={[0.03, 0.23, 0.018]} />
        <meshStandardMaterial color="#f6f1e7" roughness={0.46} />
      </mesh>

      {/* Broad Golden Brocade Obi Sash & Rear Otaiko Drum Knot */}
      <mesh position={[0, 0.81, 0]} castShadow>
        <cylinderGeometry args={[0.148, 0.152, 0.22, 26]} />
        <meshPhysicalMaterial
          color="#cfa253"
          roughness={0.34}
          metalness={0.22}
          sheen={0.85}
          sheenColor="#fff1c4"
        />
      </mesh>
      {/* Crimson Obijime center silk cord & gold obidome clasp */}
      <mesh position={[0, 0.81, 0]}>
        <cylinderGeometry args={[0.154, 0.154, 0.022, 26]} />
        <meshStandardMaterial color="#a43129" roughness={0.4} />
      </mesh>
      <mesh position={[0, 0.81, 0.158]}>
        <boxGeometry args={[0.042, 0.03, 0.016]} />
        <meshStandardMaterial color="#f0d9a8" roughness={0.22} metalness={0.75} />
      </mesh>
      {/* Rear Otaiko drum knot */}
      <mesh position={[0, 0.82, -0.175]} castShadow>
        <boxGeometry args={[0.19, 0.22, 0.065]} />
        <meshStandardMaterial color="#cfa253" roughness={0.36} metalness={0.2} />
      </mesh>

      {/* Iconic Rectangular Hanging Tamoto Sleeves + Crimson Nagajuban Lining */}
      <group position={[-0.125, 1.24, 0]} scale={[-1, 1, 1]}>
        <mesh geometry={geos.tamotoSleeve} castShadow>
          <meshPhysicalMaterial
            color="#1d2c42"
            roughness={0.38}
            sheen={0.85}
            sheenColor="#97bddb"
          />
        </mesh>
        {/* Crimson inner sleeve lining peek */}
        <mesh position={[0.252, -0.11, 0]}>
          <boxGeometry args={[0.014, 0.24, 0.064]} />
          <meshStandardMaterial color="#b63830" roughness={0.45} />
        </mesh>
      </group>
      <group position={[0.125, 1.24, 0]}>
        <mesh geometry={geos.tamotoSleeve} castShadow>
          <meshPhysicalMaterial
            color="#1d2c42"
            roughness={0.38}
            sheen={0.85}
            sheenColor="#97bddb"
          />
        </mesh>
        <mesh position={[0.252, -0.11, 0]}>
          <boxGeometry args={[0.014, 0.24, 0.064]} />
          <meshStandardMaterial color="#b63830" roughness={0.45} />
        </mesh>
      </group>
    </group>
  );
}

/**
 * 3. SOUTH KOREA: Korean Hanbok (한복 · 치마저고리)
 * Cropped ivory-celadon Jeogori jacket with curved Baerae sleeves & crimson Otgoreum ribbon,
 * paired with a voluminous high-waisted bell-shaped Chima skirt.
 */
export function KoreanHanbokGarment() {
  const geos = useMemo(() => {
    // Voluminous bell-shaped high-waisted Chima starting right beneath the chest
    const chimaGeo = createLatheProfile(
      [
        [0.138, 0.99],
        [0.19, 0.85],
        [0.26, 0.62],
        [0.31, 0.34],
        [0.335, 0.04],
      ],
      34
    );

    const chimaHemGeo = createLatheProfile(
      [
        [0.338, 0.045],
        [0.331, 0.13],
      ],
      34
    );

    // Cropped fitted Jeogori jacket
    const jeogoriGeo = createLatheProfile(
      [
        [0.144, 0.96],
        [0.142, 1.12],
        [0.146, 1.24],
        [0.068, 1.32],
      ],
      28
    );

    // Signature curved Baerae sleeve underside
    const baeraeSleeve = createExtrudedSleeve(
      [
        [0.0, 0.04],
        [0.21, -0.09],
        [0.24, -0.25],
        [0.11, -0.27],
        [0.02, -0.16],
      ],
      0.056
    );

    // Flowing crimson Otgoreum ribbons
    const longRibbon = createCurvedSleeve(
      [
        [0.03, 1.08, 0.15],
        [0.075, 0.88, 0.22],
        [0.09, 0.56, 0.3],
      ],
      0.018
    );
    const shortRibbon = createCurvedSleeve(
      [
        [0.03, 1.08, 0.15],
        [-0.01, 0.92, 0.2],
        [-0.02, 0.72, 0.26],
      ],
      0.016
    );

    return {
      chimaGeo,
      chimaHemGeo,
      jeogoriGeo,
      baeraeSleeve,
      longRibbon,
      shortRibbon,
    };
  }, []);

  const chimaPleats = useMemo(() => {
    const arr: number[] = [];
    for (let i = 0; i < 14; i++) {
      arr.push((i / 14) * Math.PI * 2);
    }
    return arr;
  }, []);

  return (
    <group>
      <MuseumMannequinStand />

      {/* Voluminous Bell-Shaped Chima Skirt */}
      <mesh geometry={geos.chimaGeo} castShadow receiveShadow>
        <meshPhysicalMaterial
          color="#c86d5e"
          roughness={0.44}
          metalness={0.04}
          sheen={0.85}
          sheenColor="#f5c2b2"
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Delicate Vertical Chima Folds */}
      {chimaPleats.map((ang, idx) => (
        <mesh
          key={`chima-pleat-${idx}`}
          position={[Math.sin(ang) * 0.265, 0.48, Math.cos(ang) * 0.265]}
          rotation={[0.2 * Math.cos(ang), ang, -0.2 * Math.sin(ang)]}
        >
          <boxGeometry args={[0.012, 0.78, 0.022]} />
          <meshStandardMaterial color="#b45a4c" roughness={0.48} />
        </mesh>
      ))}

      {/* Gold Geumbak Hem Band */}
      <mesh geometry={geos.chimaHemGeo}>
        <meshStandardMaterial
          color="#dfbe7b"
          roughness={0.32}
          metalness={0.45}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Cropped Ivory-Celadon Jeogori Jacket */}
      <mesh geometry={geos.jeogoriGeo} castShadow receiveShadow>
        <meshPhysicalMaterial
          color="#d9e5dd"
          roughness={0.42}
          sheen={0.75}
          sheenColor="#ffffff"
        />
      </mesh>

      {/* Crisp White Curved Dongjeong Neckline Collar */}
      <mesh position={[0, 1.24, 0.1]} rotation={[0.45, 0, 0]}>
        <torusGeometry args={[0.068, 0.014, 10, 22, Math.PI * 1.15]} />
        <meshStandardMaterial color="#faf7f0" roughness={0.45} />
      </mesh>

      {/* Signature Curved Baerae Sleeves with Dark Pine Kkeutdong Cuffs */}
      <group position={[-0.125, 1.22, 0]} scale={[-1, 1, 1]}>
        <mesh geometry={geos.baeraeSleeve} castShadow>
          <meshPhysicalMaterial
            color="#d9e5dd"
            roughness={0.42}
            sheen={0.75}
            sheenColor="#ffffff"
          />
        </mesh>
        <mesh position={[0.215, -0.17, 0]} rotation={[0, 0, 0.18]}>
          <boxGeometry args={[0.05, 0.16, 0.075]} />
          <meshStandardMaterial color="#33594f" roughness={0.46} />
        </mesh>
      </group>
      <group position={[0.125, 1.22, 0]}>
        <mesh geometry={geos.baeraeSleeve} castShadow>
          <meshPhysicalMaterial
            color="#d9e5dd"
            roughness={0.42}
            sheen={0.75}
            sheenColor="#ffffff"
          />
        </mesh>
        <mesh position={[0.215, -0.17, 0]} rotation={[0, 0, 0.18]}>
          <boxGeometry args={[0.05, 0.16, 0.075]} />
          <meshStandardMaterial color="#33594f" roughness={0.46} />
        </mesh>
      </group>

      {/* Signature Asymmetric Crimson Otgoreum Bow & Flowing Ribbons */}
      <mesh position={[0.03, 1.09, 0.155]} rotation={[0, 0, -0.25]}>
        <torusGeometry args={[0.028, 0.012, 8, 16]} />
        <meshStandardMaterial color="#a82e2e" roughness={0.38} />
      </mesh>
      <mesh geometry={geos.longRibbon} castShadow>
        <meshStandardMaterial color="#a82e2e" roughness={0.38} />
      </mesh>
      <mesh geometry={geos.shortRibbon} castShadow>
        <meshStandardMaterial color="#a82e2e" roughness={0.38} />
      </mesh>
    </group>
  );
}
