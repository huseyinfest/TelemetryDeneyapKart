// =====================================================
// SOCKET.IO
// =====================================================

const socket = io();


// =====================================================
// HTML ELEMENTS
// =====================================================

const statusDot =
    document.getElementById("statusDot");

const statusText =
    document.getElementById("statusText");

const calibrateButton =
    document.getElementById("calibrateButton");

const systemMode =
    document.getElementById("systemMode");

const airframeStatus =
    document.getElementById("airframeStatus");


const accX =
    document.getElementById("accX");

const accY =
    document.getElementById("accY");

const accZ =
    document.getElementById("accZ");


const gyroX =
    document.getElementById("gyroX");

const gyroY =
    document.getElementById("gyroY");

const gyroZ =
    document.getElementById("gyroZ");


const roll =
    document.getElementById("roll");

const pitch =
    document.getElementById("pitch");

const yaw =
    document.getElementById("yaw");


const temperature =
    document.getElementById("temperature");

const packetCountElement =
    document.getElementById("packetCount");

const updateRateElement =
    document.getElementById("updateRate");


const flightStatus =
    document.getElementById("flightStatus");

const linkStatus =
    document.getElementById("linkStatus");

const hudRate =
    document.getElementById("hudRate");

const hudPackets =
    document.getElementById("hudPackets");

const hudTemperature =
    document.getElementById("hudTemperature");

const calibrationState =
    document.getElementById("calibrationState");


const hudFlightMode =
    document.getElementById("hudFlightMode");

const hudHeading =
    document.getElementById("hudHeading");

const hudLinkQuality =
    document.getElementById("hudLinkQuality");

const hudRoll =
    document.getElementById("hudRoll");

const hudPitch =
    document.getElementById("hudPitch");

const hudTemp =
    document.getElementById("hudTemp");

const hudUpdateRate =
    document.getElementById("hudUpdateRate");

const hudFPS =
    document.getElementById("hudFPS");

const hudWarning =
    document.getElementById("hudWarning");

const horizonCanvas =
    document.getElementById("horizonCanvas");

const horizonRoll =
    document.getElementById("horizonRoll");

const rollPointer =
    document.getElementById("rollPointer");

const headingTape =
    document.getElementById("headingTape");


// =====================================================
// SOCKET CONNECTION
// =====================================================

socket.on(
    "connect",
    () => {

        console.log(
            "Socket.IO connected."
        );


        statusDot.classList.add(
            "connected"
        );


        statusText.textContent =
            "CONNECTED";


        linkStatus.textContent =
            "CONNECTED";


        flightStatus.textContent =
            "STANDBY";


        systemMode.textContent =
            "SYSTEM ONLINE";


        airframeStatus.textContent =
            "ONLINE";


        hudFlightMode.textContent =
            "STANDBY";


        hudLinkQuality.textContent =
            "100%";


        setWarning(
            "SYSTEM NOMINAL",
            "normal"
        );
    }
);


socket.on(
    "disconnect",
    () => {

        console.log(
            "Socket.IO disconnected."
        );


        statusDot.classList.remove(
            "connected"
        );


        statusText.textContent =
            "DISCONNECTED";


        linkStatus.textContent =
            "LOST";


        flightStatus.textContent =
            "NO LINK";


        systemMode.textContent =
            "LINK LOST";


        airframeStatus.textContent =
            "OFFLINE";


        hudFlightMode.textContent =
            "NO LINK";


        hudLinkQuality.textContent =
            "0%";


        setWarning(
            "TELEMETRY LINK LOST",
            "danger"
        );
    }
);


// =====================================================
// THREE.JS
// =====================================================

const droneContainer =
    document.getElementById(
        "droneContainer"
    );


const scene =
    new THREE.Scene();


const camera =
    new THREE.PerspectiveCamera(
        45,
        droneContainer.clientWidth /
        droneContainer.clientHeight,
        0.1,
        100
    );


const renderer =
    new THREE.WebGLRenderer({
        antialias: true,
        alpha: true
    });


renderer.setPixelRatio(
    Math.min(
        window.devicePixelRatio,
        2
    )
);


renderer.setSize(
    droneContainer.clientWidth,
    droneContainer.clientHeight
);


droneContainer.appendChild(
    renderer.domElement
);


camera.position.set(
    0,
    3,
    8
);


camera.lookAt(
    0,
    0,
    0
);


// =====================================================
// LIGHTING
// =====================================================

const ambientLight =
    new THREE.AmbientLight(
        0xffffff,
        1.5
    );

scene.add(
    ambientLight
);


const directionalLight =
    new THREE.DirectionalLight(
        0xffffff,
        3
    );

directionalLight.position.set(
    4,
    8,
    6
);

scene.add(
    directionalLight
);


const fillLight =
    new THREE.DirectionalLight(
        0x88aaff,
        1.2
    );

fillLight.position.set(
    -5,
    3,
    -4
);

scene.add(
    fillLight
);


// =====================================================
// DRONE GROUP
// =====================================================

const drone =
    new THREE.Group();

scene.add(
    drone
);


// =====================================================
// MATERIALS
// =====================================================

const carbonMaterial =
    new THREE.MeshStandardMaterial({
        color: 0x11151a,
        metalness: 0.75,
        roughness: 0.28
    });


const carbonEdgeMaterial =
    new THREE.MeshStandardMaterial({
        color: 0x202832,
        metalness: 0.8,
        roughness: 0.22
    });


const metalMaterial =
    new THREE.MeshStandardMaterial({
        color: 0x394552,
        metalness: 0.95,
        roughness: 0.18
    });


const blackMaterial =
    new THREE.MeshStandardMaterial({
        color: 0x050607,
        metalness: 0.65,
        roughness: 0.25
    });


const electronicMaterial =
    new THREE.MeshStandardMaterial({
        color: 0x17212b,
        metalness: 0.35,
        roughness: 0.55
    });


// =====================================================
// MAIN FRAME
// =====================================================

const frame =
    new THREE.Mesh(
        new THREE.BoxGeometry(
            2.6,
            0.16,
            1.65
        ),
        carbonMaterial
    );

drone.add(
    frame
);


// =====================================================
// UPPER DECK
// =====================================================

const deck =
    new THREE.Mesh(
        new THREE.BoxGeometry(
            1.75,
            0.12,
            1.15
        ),
        carbonEdgeMaterial
    );

deck.position.y =
    0.28;

drone.add(
    deck
);


// =====================================================
// ELECTRONICS STACK
// =====================================================

const stack =
    new THREE.Mesh(
        new THREE.BoxGeometry(
            0.9,
            0.28,
            0.75
        ),
        electronicMaterial
    );

stack.position.y =
    0.48;

drone.add(
    stack
);


const stackTop =
    new THREE.Mesh(
        new THREE.BoxGeometry(
            0.72,
            0.06,
            0.6
        ),
        blackMaterial
    );

stackTop.position.y =
    0.65;

drone.add(
    stackTop
);


// =====================================================
// BATTERY
// =====================================================

const battery =
    new THREE.Mesh(
        new THREE.BoxGeometry(
            1.35,
            0.32,
            0.58
        ),
        blackMaterial
    );

battery.position.set(
    0,
    0.67,
    0.15
);

drone.add(
    battery
);


// =====================================================
// BATTERY STRAPS
// =====================================================

function createBatteryStrap(
    z
) {

    const strap =
        new THREE.Mesh(
            new THREE.BoxGeometry(
                0.12,
                0.36,
                0.7
            ),
            metalMaterial
        );


    strap.position.set(
        0,
        0.67,
        z
    );


    drone.add(
        strap
    );
}


createBatteryStrap(
    -0.12
);

createBatteryStrap(
    0.42
);


// =====================================================
// ARMS
// =====================================================

const armGeometry =
    new THREE.BoxGeometry(
        4.1,
        0.18,
        0.24
    );


const armMaterial =
    new THREE.MeshStandardMaterial({
        color: 0x0d1115,
        metalness: 0.8,
        roughness: 0.25
    });


function createArm(
    rotation
) {

    const arm =
        new THREE.Mesh(
            armGeometry,
            armMaterial
        );


    arm.rotation.y =
        rotation;


    drone.add(
        arm
    );
}


createArm(
    Math.PI / 4
);

createArm(
    -Math.PI / 4
);


// =====================================================
// MOTOR POSITIONS
// =====================================================

const motorPositions = [

    [1.43, 0.10, 1.43],

    [-1.43, 0.10, 1.43],

    [1.43, 0.10, -1.43],

    [-1.43, 0.10, -1.43]

];


// =====================================================
// MOTORS
// =====================================================

const motorGeometry =
    new THREE.CylinderGeometry(
        0.25,
        0.25,
        0.32,
        24
    );


const motors = [];


motorPositions.forEach(
    (position) => {

        const motor =
            new THREE.Mesh(
                motorGeometry,
                metalMaterial
            );


        motor.position.set(
            position[0],
            position[1],
            position[2]
        );


        drone.add(
            motor
        );


        motors.push(
            motor
        );
    }
);


// =====================================================
// MOTOR CAPS
// =====================================================

const capGeometry =
    new THREE.CylinderGeometry(
        0.16,
        0.16,
        0.05,
        24
    );


motorPositions.forEach(
    (position) => {

        const cap =
            new THREE.Mesh(
                capGeometry,
                blackMaterial
            );


        cap.position.set(
            position[0],
            0.29,
            position[2]
        );


        drone.add(
            cap
        );
    }
);


// =====================================================
// PROPELLERS
// =====================================================

const propGeometry =
    new THREE.BoxGeometry(
        1.35,
        0.025,
        0.09
    );


const propMaterial =
    new THREE.MeshStandardMaterial({
        color: 0x697581,
        transparent: true,
        opacity: 0.55
    });


const propellers = [];


motorPositions.forEach(
    (position) => {

        const prop =
            new THREE.Mesh(
                propGeometry,
                propMaterial
            );


        prop.position.set(
            position[0],
            0.34,
            position[2]
        );


        drone.add(
            prop
        );


        propellers.push(
            prop
        );
    }
);


// =====================================================
// FPV CAMERA
// =====================================================

const fpvBody =
    new THREE.Mesh(
        new THREE.BoxGeometry(
            0.65,
            0.42,
            0.62
        ),
        blackMaterial
    );

fpvBody.position.set(
    0,
    0.48,
    -0.83
);

drone.add(
    fpvBody
);


const fpvFront =
    new THREE.Mesh(
        new THREE.CylinderGeometry(
            0.19,
            0.19,
            0.12,
            32
        ),
        metalMaterial
    );

fpvFront.rotation.x =
    Math.PI / 2;

fpvFront.position.set(
    0,
    0.48,
    -1.17
);

drone.add(
    fpvFront
);


const lens =
    new THREE.Mesh(
        new THREE.CylinderGeometry(
            0.13,
            0.13,
            0.08,
            32
        ),
        blackMaterial
    );

lens.rotation.x =
    Math.PI / 2;

lens.position.set(
    0,
    0.48,
    -1.25
);

drone.add(
    lens
);


// =====================================================
// ANTENNAS
// =====================================================

const antennaGeometry =
    new THREE.CylinderGeometry(
        0.025,
        0.025,
        1.1,
        10
    );


function createAntenna(
    x,
    z
) {

    const antenna =
        new THREE.Mesh(
            antennaGeometry,
            metalMaterial
        );


    antenna.position.set(
        x,
        0.75,
        z
    );


    antenna.rotation.x =
        Math.PI / 8;


    drone.add(
        antenna
    );
}


createAntenna(
    -0.48,
    0.58
);

createAntenna(
    0.48,
    0.58
);


// =====================================================
// LED SYSTEM
// =====================================================

const ledGeometry =
    new THREE.SphereGeometry(
        0.055,
        12,
        12
    );


const ledMaterial =
    new THREE.MeshStandardMaterial({
        color: 0xffffff,
        emissive: 0xffffff,
        emissiveIntensity: 4
    });


const leds = [];


const ledLights = [];


motorPositions.forEach(
    (position) => {

        const led =
            new THREE.Mesh(
                ledGeometry,
                ledMaterial
            );


        led.position.set(
            position[0],
            0.31,
            position[2]
        );


        drone.add(
            led
        );


        leds.push(
            led
        );


        const light =
            new THREE.PointLight(
                0xffffff,
                1.5,
                2
            );


        light.position.set(
            position[0],
            0.32,
            position[2]
        );


        drone.add(
            light
        );


        ledLights.push(
            light
        );
    }
);


// =====================================================
// GROUND
// =====================================================

const grid =
    new THREE.GridHelper(
        12,
        24,
        0x34404d,
        0x202a36
    );


grid.position.y =
    -0.35;


scene.add(
    grid
);


// =====================================================
// ARTIFICIAL HORIZON
// =====================================================

function resizeHorizon() {

    const rect =
        horizonCanvas.getBoundingClientRect();


    const dpr =
        window.devicePixelRatio || 1;


    horizonCanvas.width =
        rect.width * dpr;


    horizonCanvas.height =
        rect.height * dpr;


    const ctx =
        horizonCanvas.getContext(
            "2d"
        );


    ctx.setTransform(
        dpr,
        0,
        0,
        dpr,
        0,
        0
    );
}


function drawHorizon(
    rollDegrees,
    pitchDegrees
) {

    const rect =
        horizonCanvas.getBoundingClientRect();


    const width =
        rect.width;


    const height =
        rect.height;


    const ctx =
        horizonCanvas.getContext(
            "2d"
        );


    ctx.clearRect(
        0,
        0,
        width,
        height
    );


    ctx.save();


    ctx.translate(
        width / 2,
        height / 2
    );


    ctx.rotate(
        THREE.MathUtils.degToRad(
            -rollDegrees
        )
    );


    const pitchPixels =
        pitchDegrees * 4;


    ctx.translate(
        0,
        pitchPixels
    );


    // SKY

    ctx.fillStyle =
        "#263b50";


    ctx.fillRect(
        -width,
        -height * 2,
        width * 2,
        height * 2
    );


    // GROUND

    ctx.fillStyle =
        "#252a2f";


    ctx.fillRect(
        -width,
        0,
        width * 2,
        height * 2
    );


    // HORIZON

    ctx.strokeStyle =
        "rgba(255,255,255,0.8)";

    ctx.lineWidth = 2;

    ctx.beginPath();

    ctx.moveTo(
        -width,
        0
    );

    ctx.lineTo(
        width,
        0
    );

    ctx.stroke();


    // PITCH LADDER

    for (
        let angle = -60;
        angle <= 60;
        angle += 10
    ) {

        if (
            angle === 0
        ) {
            continue;
        }


        const y =
            -angle * 4;


        const lineWidth =
            angle % 20 === 0
                ? 70
                : 40;


        ctx.strokeStyle =
            "rgba(255,255,255,0.65)";


        ctx.lineWidth =
            1;


        ctx.beginPath();


        ctx.moveTo(
            -lineWidth,
            y
        );


        ctx.lineTo(
            lineWidth,
            y
        );


        ctx.stroke();


        if (
            angle % 20 === 0
        ) {

            ctx.fillStyle =
                "rgba(255,255,255,0.7)";


            ctx.font =
                "11px monospace";


            ctx.textAlign =
                "center";


            ctx.fillText(
                Math.abs(angle) + "°",
                0,
                y - 5
            );
        }
    }


    ctx.restore();


    horizonRoll.textContent =
        "ROLL " +
        rollDegrees.toFixed(1) +
        "°";
}


// =====================================================
// HEADING TAPE
// =====================================================

function createHeadingTape() {

    headingTape.innerHTML = "";


    const marker =
        document.createElement(
            "div"
        );


    marker.className =
        "heading-center-marker";


    headingTape.appendChild(
        marker
    );


    for (
        let angle = 0;
        angle < 360;
        angle += 10
    ) {

        const item =
            document.createElement(
                "div"
            );


        item.className =
            "heading-item";


        item.dataset.angle =
            angle;


        item.textContent =
            getHeadingLabel(
                angle
            );


        headingTape.appendChild(
            item
        );
    }
}


function getHeadingLabel(
    angle
) {

    if (
        angle === 0
    ) {
        return "N";
    }


    if (
        angle === 90
    ) {
        return "E";
    }


    if (
        angle === 180
    ) {
        return "S";
    }


    if (
        angle === 270
    ) {
        return "W";
    }


    return String(
        angle
    ).padStart(
        3,
        "0"
    );
}


function updateHeadingTape(
    heading
) {

    const items =
        headingTape.querySelectorAll(
            ".heading-item"
        );


    const width =
        headingTape.clientWidth;


    const center =
        width / 2;


    items.forEach(
        (item) => {

            let angle =
                Number(
                    item.dataset.angle
                );


            let difference =
                angle -
                heading;


            while (
                difference > 180
            ) {
                difference -= 360;
            }


            while (
                difference < -180
            ) {
                difference += 360;
            }


            const x =
                center +
                difference * 3.2;


            item.style.left =
                x + "px";


            const visible =
                x > -50 &&
                x < width + 50;


            item.style.display =
                visible
                    ? "block"
                    : "none";
        }
    );
}


// =====================================================
// DATA STATE
// =====================================================

let packetCount = 0;

let packetsThisSecond = 0;

let lastRateTime =
    performance.now();


let currentRoll = 0;

let currentPitch = 0;

let currentYaw = 0;

let currentTemperature = 0;


// =====================================================
// GRAPH DATA
// =====================================================

const MAX_POINTS =
    150;


const accXData = [];
const accYData = [];
const accZData = [];


const rollData = [];
const pitchData = [];
const yawData = [];


// =====================================================
// GRAPH CANVASES
// =====================================================

const sensorCanvas =
    document.getElementById(
        "sensorGraph"
    );


const sensorCtx =
    sensorCanvas.getContext(
        "2d"
    );


const attitudeCanvas =
    document.getElementById(
        "attitudeGraph"
    );


const attitudeCtx =
    attitudeCanvas.getContext(
        "2d"
    );


// =====================================================
// CANVAS PREPARATION
// =====================================================

function prepareCanvas(
    canvas,
    ctx
) {

    const width =
        canvas.clientWidth;


    const height =
        canvas.clientHeight;


    const dpr =
        window.devicePixelRatio || 1;


    canvas.width =
        width * dpr;


    canvas.height =
        height * dpr;


    ctx.setTransform(
        dpr,
        0,
        0,
        dpr,
        0,
        0
    );


    return {
        width,
        height
    };
}


// =====================================================
// ACCELERATION GRAPH
// =====================================================

function drawSensorGraph() {

    const {
        width,
        height
    } =
        prepareCanvas(
            sensorCanvas,
            sensorCtx
        );


    sensorCtx.clearRect(
        0,
        0,
        width,
        height
    );


    drawGrid(
        sensorCtx,
        width,
        height
    );


    drawGraphLine(
        sensorCtx,
        accXData,
        width,
        height,
        -20,
        20
    );


    drawGraphLine(
        sensorCtx,
        accYData,
        width,
        height,
        -20,
        20
    );


    drawGraphLine(
        sensorCtx,
        accZData,
        width,
        height,
        -20,
        20
    );
}


// =====================================================
// ATTITUDE GRAPH
// =====================================================

function drawAttitudeGraph() {

    const {
        width,
        height
    } =
        prepareCanvas(
            attitudeCanvas,
            attitudeCtx
        );


    attitudeCtx.clearRect(
        0,
        0,
        width,
        height
    );


    drawGrid(
        attitudeCtx,
        width,
        height
    );


    drawGraphLine(
        attitudeCtx,
        rollData,
        width,
        height,
        -180,
        180
    );


    drawGraphLine(
        attitudeCtx,
        pitchData,
        width,
        height,
        -180,
        180
    );


    drawGraphLine(
        attitudeCtx,
        yawData,
        width,
        height,
        -180,
        180
    );
}


// =====================================================
// GRAPH GRID
// =====================================================

function drawGrid(
    ctx,
    width,
    height
) {

    ctx.strokeStyle =
        "#202a36";

    ctx.lineWidth = 1;


    for (
        let y = 0;
        y < height;
        y += 40
    ) {

        ctx.beginPath();

        ctx.moveTo(
            0,
            y
        );

        ctx.lineTo(
            width,
            y
        );

        ctx.stroke();
    }


    ctx.beginPath();

    ctx.moveTo(
        0,
        height / 2
    );

    ctx.lineTo(
        width,
        height / 2
    );

    ctx.stroke();
}


// =====================================================
// GRAPH LINE
// =====================================================

function drawGraphLine(
    ctx,
    data,
    width,
    height,
    min,
    max
) {

    if (
        data.length < 2
    ) {
        return;
    }


    ctx.beginPath();


    data.forEach(
        (value, index) => {

            const x =
                (
                    index /
                    (MAX_POINTS - 1)
                ) *
                width;


            let normalized =
                (
                    value -
                    min
                ) /
                (
                    max -
                    min
                );


            normalized =
                Math.max(
                    0,
                    Math.min(
                        1,
                        normalized
                    )
                );


            const y =
                height -
                normalized *
                height;


            if (
                index === 0
            ) {

                ctx.moveTo(
                    x,
                    y
                );

            } else {

                ctx.lineTo(
                    x,
                    y
                );
            }
        }
    );


    ctx.strokeStyle =
        "#ffffff";

    ctx.lineWidth =
        1.5;

    ctx.stroke();
}


// =====================================================
// SENSOR DATA
// =====================================================

socket.on(
    "sensor_data",
    (data) => {

        // ---------------------------------------------
        // ACCELEROMETER
        // ---------------------------------------------

        accX.textContent =
            data.acc.x.toFixed(2);

        accY.textContent =
            data.acc.y.toFixed(2);

        accZ.textContent =
            data.acc.z.toFixed(2);


        // ---------------------------------------------
        // GYROSCOPE
        // ---------------------------------------------

        gyroX.textContent =
            data.gyro.x.toFixed(2);

        gyroY.textContent =
            data.gyro.y.toFixed(2);

        gyroZ.textContent =
            data.gyro.z.toFixed(2);


        // ---------------------------------------------
        // ATTITUDE
        // ---------------------------------------------

        currentRoll =
            data.attitude.roll;

        currentPitch =
            data.attitude.pitch;

        currentYaw =
            data.attitude.yaw;


        roll.textContent =
            currentRoll.toFixed(2);

        pitch.textContent =
            currentPitch.toFixed(2);

        yaw.textContent =
            currentYaw.toFixed(2);


        hudRoll.textContent =
            currentRoll.toFixed(1) +
            "°";


        hudPitch.textContent =
            currentPitch.toFixed(1) +
            "°";


        hudHeading.textContent =
            String(
                Math.round(
                    normalizeHeading(
                        currentYaw
                    )
                )
            ).padStart(
                3,
                "0"
            ) + "°";


        updateHeadingTape(
            normalizeHeading(
                currentYaw
            )
        );


        // ---------------------------------------------
        // 3D DRONE
        // ---------------------------------------------

        drone.rotation.x =
            THREE.MathUtils.degToRad(
                currentPitch
            );


        drone.rotation.y =
            THREE.MathUtils.degToRad(
                currentYaw
            );


        drone.rotation.z =
            THREE.MathUtils.degToRad(
                currentRoll
            );


        // ---------------------------------------------
        // HORIZON
        // ---------------------------------------------

        drawHorizon(
            currentRoll,
            currentPitch
        );


        // ---------------------------------------------
        // ROLL POINTER
        // ---------------------------------------------

        rollPointer.style.transform =
            "translateX(-50%) rotate(" +
            currentRoll +
            "deg)";


        // ---------------------------------------------
        // TEMPERATURE
        // ---------------------------------------------

        currentTemperature =
            data.temperature;


        temperature.textContent =
            currentTemperature.toFixed(2) +
            " °C";


        hudTemperature.textContent =
            currentTemperature.toFixed(1) +
            " °C";


        hudTemp.textContent =
            currentTemperature.toFixed(1) +
            "°C";


        // ---------------------------------------------
        // STATUS
        // ---------------------------------------------

        flightStatus.textContent =
            "MONITORING";


        hudFlightMode.textContent =
            "MANUAL";


        systemMode.textContent =
            "TELEMETRY ACTIVE";


        // ---------------------------------------------
        // PACKETS
        // ---------------------------------------------

        packetCount++;

        packetsThisSecond++;


        packetCountElement.textContent =
            packetCount;


        hudPackets.textContent =
            packetCount;


        // ---------------------------------------------
        // GRAPH DATA
        // ---------------------------------------------

        pushData(
            accXData,
            data.acc.x
        );

        pushData(
            accYData,
            data.acc.y
        );

        pushData(
            accZData,
            data.acc.z
        );


        pushData(
            rollData,
            currentRoll
        );

        pushData(
            pitchData,
            currentPitch
        );

        pushData(
            yawData,
            currentYaw
        );


        drawSensorGraph();

        drawAttitudeGraph();


        // ---------------------------------------------
        // WARNING SYSTEM
        // ---------------------------------------------

        updateWarning(
            data
        );
    }
);


// =====================================================
// DATA BUFFER
// =====================================================

function pushData(
    array,
    value
) {

    array.push(
        value
    );


    if (
        array.length >
        MAX_POINTS
    ) {

        array.shift();
    }
}


// =====================================================
// HEADING NORMALIZATION
// =====================================================

function normalizeHeading(
    value
) {

    let heading =
        value % 360;


    if (
        heading < 0
    ) {

        heading += 360;
    }


    return heading;
}


// =====================================================
// WARNING SYSTEM
// =====================================================

function updateWarning(
    data
) {

    const accelerationMagnitude =
        Math.sqrt(
            data.acc.x * data.acc.x +
            data.acc.y * data.acc.y +
            data.acc.z * data.acc.z
        );


    const gyroMagnitude =
        Math.sqrt(
            data.gyro.x * data.gyro.x +
            data.gyro.y * data.gyro.y +
            data.gyro.z * data.gyro.z
        );


    if (
        Math.abs(currentRoll) > 70 ||
        Math.abs(currentPitch) > 70
    ) {

        setWarning(
            "EXTREME ATTITUDE",
            "danger"
        );

        return;
    }


    if (
        accelerationMagnitude > 30
    ) {

        setWarning(
            "HIGH ACCELERATION",
            "warning"
        );

        return;
    }


    if (
        gyroMagnitude > 8
    ) {

        setWarning(
            "HIGH ROTATION RATE",
            "warning"
        );

        return;
    }


    if (
        currentTemperature > 55
    ) {

        setWarning(
            "HIGH SENSOR TEMPERATURE",
            "warning"
        );

        return;
    }


    setWarning(
        "SYSTEM NOMINAL",
        "normal"
    );
}


// =====================================================
// WARNING DISPLAY
// =====================================================

function setWarning(
    message,
    type
) {

    hudWarning.textContent =
        message;


    hudWarning.classList.remove(
        "warning",
        "danger"
    );


    if (
        type === "warning"
    ) {

        hudWarning.classList.add(
            "warning"
        );
    }


    if (
        type === "danger"
    ) {

        hudWarning.classList.add(
            "danger"
        );
    }
}


// =====================================================
// UPDATE RATE
// =====================================================

setInterval(
    () => {

        const now =
            performance.now();


        const elapsed =
            (
                now -
                lastRateTime
            ) / 1000;


        const hz =
            packetsThisSecond /
            elapsed;


        const rate =
            hz.toFixed(1);


        updateRateElement.textContent =
            rate +
            " Hz";


        hudRate.textContent =
            rate +
            " Hz";


        hudUpdateRate.textContent =
            rate +
            " Hz";


        packetsThisSecond =
            0;


        lastRateTime =
            now;

    },
    1000
);


// =====================================================
// CALIBRATION
// =====================================================

let isCalibrating =
    false;


calibrateButton.addEventListener(
    "click",
    () => {

        if (
            isCalibrating
        ) {

            return;
        }


        isCalibrating =
            true;


        calibrateButton.disabled =
            true;


        calibrateButton.classList.add(
            "calibrating"
        );


        calibrateButton.classList.remove(
            "success"
        );


        calibrateButton.textContent =
            "CALIBRATING...";


        calibrationState.textContent =
            "CALIBRATING";


        hudFlightMode.textContent =
            "CALIBRATING";


        setWarning(
            "KEEP SENSOR STILL",
            "warning"
        );


        socket.emit(
            "calibrate"
        );
    }
);


// =====================================================
// CALIBRATION STATUS
// =====================================================

socket.on(
    "calibration_status",
    (data) => {

        if (
            data.status ===
            "started"
        ) {

            calibrateButton.textContent =
                "KEEP STILL";


            calibrationState.textContent =
                "KEEP STILL";


            hudFlightMode.textContent =
                "CALIBRATING";
        }


        if (
            data.status ===
            "completed"
        ) {

            isCalibrating =
                false;


            calibrateButton.disabled =
                false;


            calibrateButton.classList.remove(
                "calibrating"
            );


            calibrateButton.classList.add(
                "success"
            );


            calibrateButton.textContent =
                "CALIBRATED";


            calibrationState.textContent =
                "READY";


            hudFlightMode.textContent =
                "READY";


            currentRoll = 0;

            currentPitch = 0;


            roll.textContent =
                "0.00";


            pitch.textContent =
                "0.00";


            hudRoll.textContent =
                "0.0°";


            hudPitch.textContent =
                "0.0°";


            drawHorizon(
                0,
                0
            );


            setWarning(
                "CALIBRATION COMPLETE",
                "normal"
            );


            setTimeout(
                () => {

                    calibrateButton.classList.remove(
                        "success"
                    );


                    calibrateButton.textContent =
                        "CALIBRATE";

                },
                1500
            );
        }
    }
);


// =====================================================
// PROPELLERS
// =====================================================

function animatePropellers() {

    propellers.forEach(
        (
            propeller,
            index
        ) => {

            const direction =
                index % 2 === 0
                    ? 1
                    : -1;


            propeller.rotation.y +=
                0.22 *
                direction;
        }
    );
}


// =====================================================
// LEDS
// =====================================================

function animateLEDs() {

    const time =
        performance.now() /
        300;


    const intensity =
        2.5 +
        Math.sin(time) *
        1.5;


    leds.forEach(
        (led) => {

            led.material
                .emissiveIntensity =
                    intensity;
        }
    );


    ledLights.forEach(
        (light) => {

            light.intensity =
                intensity;
        }
    );
}


// =====================================================
// FPS
// =====================================================

let fpsFrames = 0;

let fpsLastTime =
    performance.now();


function updateFPS() {

    fpsFrames++;


    const now =
        performance.now();


    if (
        now -
        fpsLastTime >=
        1000
    ) {

        const fps =
            Math.round(
                fpsFrames /
                (
                    (
                        now -
                        fpsLastTime
                    ) / 1000
                )
            );


        hudFPS.textContent =
            fps;


        fpsFrames =
            0;


        fpsLastTime =
            now;
    }
}


// =====================================================
// THREE.JS ANIMATION
// =====================================================

function animate() {

    requestAnimationFrame(
        animate
    );


    animatePropellers();

    animateLEDs();

    updateFPS();


    renderer.render(
        scene,
        camera
    );
}


animate();


// =====================================================
// RESIZE
// =====================================================

window.addEventListener(
    "resize",
    () => {

        const width =
            droneContainer.clientWidth;


        const height =
            droneContainer.clientHeight;


        camera.aspect =
            width /
            height;


        camera.updateProjectionMatrix();


        renderer.setSize(
            width,
            height
        );


        resizeHorizon();


        drawHorizon(
            currentRoll,
            currentPitch
        );


        drawSensorGraph();

        drawAttitudeGraph();


        updateHeadingTape(
            normalizeHeading(
                currentYaw
            )
        );
    }
);


// =====================================================
// INITIALIZATION
// =====================================================

createHeadingTape();


resizeHorizon();


drawHorizon(
    0,
    0
);


drawSensorGraph();


drawAttitudeGraph();