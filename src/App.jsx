import { useEffect, useLayoutEffect, useRef, useState } from "react";
import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { useNavigate } from "react-router-dom";

const createLocationLogoMarkers = () => [
    { key: "logo-14-1", image: "品牌LOGO-14.png", left: "50%", top: "40%" },

    { key: "logo-13-1", image: "品牌LOGO-13.png", left: "34%", top: "28%" },
    { key: "logo-13-2", image: "品牌LOGO-13.png", left: "43%", top: "58%" },
    { key: "logo-13-3", image: "品牌LOGO-13.png", left: "57%", top: "32%" },
    { key: "logo-13-4", image: "品牌LOGO-13.png", left: "66%", top: "62%" },
    { key: "logo-13-5", image: "品牌LOGO-13.png", left: "76%", top: "46%" },

    { key: "logo-12-1", image: "品牌LOGO-12.png", left: "18%", top: "24%" },
    { key: "logo-12-2", image: "品牌LOGO-12.png", left: "24%", top: "38%" },
    { key: "logo-12-3", image: "品牌LOGO-12.png", left: "29%", top: "68%" },
    { key: "logo-12-4", image: "品牌LOGO-12.png", left: "35%", top: "48%" },
    { key: "logo-12-5", image: "品牌LOGO-12.png", left: "39%", top: "20%" },
    { key: "logo-12-6", image: "品牌LOGO-12.png", left: "45%", top: "36%" },
    { key: "logo-12-7", image: "品牌LOGO-12.png", left: "48%", top: "72%" },
    { key: "logo-12-8", image: "品牌LOGO-12.png", left: "52%", top: "24%" },
    { key: "logo-12-9", image: "品牌LOGO-12.png", left: "55%", top: "54%" },
    { key: "logo-12-10", image: "品牌LOGO-12.png", left: "59%", top: "76%" },
    { key: "logo-12-11", image: "品牌LOGO-12.png", left: "62%", top: "42%" },
    { key: "logo-12-12", image: "品牌LOGO-12.png", left: "68%", top: "24%" },
    { key: "logo-12-13", image: "品牌LOGO-12.png", left: "70%", top: "52%" },
    { key: "logo-12-14", image: "品牌LOGO-12.png", left: "73%", top: "74%" },
    { key: "logo-12-15", image: "品牌LOGO-12.png", left: "79%", top: "30%" },
    { key: "logo-12-16", image: "品牌LOGO-12.png", left: "82%", top: "60%" },
    { key: "logo-12-17", image: "品牌LOGO-12.png", left: "86%", top: "42%" },
    { key: "logo-12-18", image: "品牌LOGO-12.png", left: "21%", top: "56%" },
    { key: "logo-12-19", image: "品牌LOGO-12.png", left: "31%", top: "82%" },
    { key: "logo-12-20", image: "品牌LOGO-12.png", left: "60%", top: "30%" },
];

const locationLogoMarkerSizes = {
    "logo-14-1": "52px",
    "logo-13-1": "52px",
    "logo-13-2": "52px",
    "logo-13-3": "52px",
    "logo-13-4": "52px",
    "logo-13-5": "52px",
    "logo-12-1": "30px",
    "logo-12-2": "30px",
    "logo-12-3": "30px",
    "logo-12-4": "30px",
    "logo-12-5": "30px",
    "logo-12-6": "30px",
    "logo-12-7": "30px",
    "logo-12-8": "30px",
    "logo-12-9": "30px",
    "logo-12-10": "30px",
    "logo-12-11": "30px",
    "logo-12-12": "30px",
    "logo-12-13": "30px",
    "logo-12-14": "30px",
    "logo-12-15": "30px",
    "logo-12-16": "30px",
    "logo-12-17": "30px",
    "logo-12-18": "30px",
    "logo-12-19": "30px",
    "logo-12-20": "30px",
};

const locationLogoAddresses = {
    "logo-14-1": "?啣?敺?",
    "logo-13-1": "?啣?敺?",
    "logo-13-2": "?啣?敺?",
    "logo-13-3": "?啣?敺?",
    "logo-13-4": "?啣?敺?",
    "logo-13-5": "?啣?敺?",
};

const locationMapCenter = {
    lat: 22.9949,
    lng: 120.2038,
};

const showLegacyLocationMap = false;
const furnitureGifReplayMs = 4500;
const mapInfoOffset = {
    x: 4,
    y: -8,
};

const locationMapMarkers = [
    {
        id: "migrant-dorm-a",
        name: "蝘餃極摰輯?A",
        address: "?啣?撣????頝?202 ??",
        position: { lat: 22.99878, lng: 120.20328 },
    },
    {
        id: "migrant-dorm-b",
        name: "蝘餃極摰輯?B",
        address: "?啣?撣????頝?45 ??",
        position: { lat: 22.99778, lng: 120.20778 },
    },
    {
        id: "post-surgery-care-c",
        name: "?剜?銵??扯風?澧",
        address: "?啣?撣葉镼踹???頝?71 ??",
        position: { lat: 22.99042, lng: 120.20455 },
    },
];

const locationMapAddress = "?啣?撣????頝?202 ??";

function MapSection({ isMobile, styles }) {
    const mapCanvasRef = useRef(null);
    const mapRef = useRef(null);

    useEffect(() => {
        if (!mapCanvasRef.current || mapRef.current) {
            return undefined;
        }

        const map = new maplibregl.Map({
            container: mapCanvasRef.current,
            style: "/map-style.json",
            center: [locationMapCenter.lng, locationMapCenter.lat],
            zoom: 14.2,
            attributionControl: true,
        });

        mapRef.current = map;
        map.addControl(new maplibregl.NavigationControl({ visualizePitch: true }), "top-right");
        map.addControl(new maplibregl.FullscreenControl(), "top-right");

        locationMapMarkers.forEach((marker) => {
            const markerElement = document.createElement("button");
            markerElement.type = "button";
            markerElement.className = "location-maplibre-marker";
            markerElement.setAttribute("aria-label", marker.name);

            const popupElement = document.createElement("div");
            popupElement.className = "location-maplibre-popup";

            const popupTitle = document.createElement("h3");
            popupTitle.textContent = marker.name;

            const popupAddress = document.createElement("p");
            popupAddress.textContent = marker.address;

            popupElement.append(popupTitle, popupAddress);

            new maplibregl.Marker({
                element: markerElement,
                anchor: "bottom",
            })
                .setLngLat([marker.position.lng, marker.position.lat])
                .setPopup(
                    new maplibregl.Popup({
                        closeButton: true,
                        closeOnClick: false,
                        offset: 26,
                    }).setDOMContent(popupElement)
                )
                .addTo(map);
        });

        map.once("load", () => {
            map.resize();
        });

        return () => {
            map.remove();
            mapRef.current = null;
        };
    }, []);

    useEffect(() => {
        mapRef.current?.resize();
    }, [isMobile]);

    return (
        <div style={{ ...styles.locationMapWrapper, ...(isMobile ? styles.locationMapWrapperMobile : null) }}>
            <div ref={mapCanvasRef} style={styles.locationMapCanvas} />
        </div>
    );
}

function FurnitureProductCardImage({
    cardKey,
    index,
    item,
    productImage,
    isMobile,
    hoveredCard,
    setHoveredCard,
    styles,
}) {
    const isHovered = hoveredCard === cardKey;
    const productImageUrl = `/images/${productImage}`;
    const objectPosition = index === 1 ? "65% center" : "center";
    const [activeLayer, setActiveLayer] = useState(0);
    const [layerSources, setLayerSources] = useState([`${productImageUrl}?replay=0`, ""]);
    const activeLayerRef = useRef(0);
    const replayKeyRef = useRef(1);

    useEffect(() => {
        activeLayerRef.current = 0;
        replayKeyRef.current = 1;
        setActiveLayer(0);
        setLayerSources([`${productImageUrl}?replay=0`, ""]);
    }, [productImageUrl]);

    useEffect(() => {
        let replayTimer;
        let isActive = true;

        const scheduleReplay = () => {
            replayTimer = window.setTimeout(() => {
                const nextLayer = activeLayerRef.current === 0 ? 1 : 0;
                const nextSource = `${productImageUrl}?replay=${replayKeyRef.current}`;
                const preloadImage = new Image();

                replayKeyRef.current += 1;

                const showPreloadedImage = () => {
                    if (!isActive) {
                        return;
                    }

                    setLayerSources((currentSources) => {
                        const nextSources = [...currentSources];
                        nextSources[nextLayer] = nextSource;
                        return nextSources;
                    });

                    window.requestAnimationFrame(() => {
                        if (!isActive) {
                            return;
                        }

                        activeLayerRef.current = nextLayer;
                        setActiveLayer(nextLayer);
                        scheduleReplay();
                    });
                };

                preloadImage.onload = showPreloadedImage;
                preloadImage.onerror = showPreloadedImage;
                preloadImage.src = nextSource;
            }, furnitureGifReplayMs);
        };

        scheduleReplay();

        return () => {
            isActive = false;
            window.clearTimeout(replayTimer);
        };
    }, [productImageUrl]);

    return (
        <div
            style={{
                ...styles.cardImage,
                ...(isMobile ? styles.cardImageMobile : null),
                backgroundImage: "none",
                backgroundSize: "cover",
                backgroundPosition: objectPosition,
            }}
            onMouseEnter={() => setHoveredCard(cardKey)}
            onMouseLeave={() => setHoveredCard(null)}
        >
            {layerSources.map((source, layerIndex) =>
                source ? (
                    <img
                        key={`${source}-${layerIndex}`}
                        src={source}
                        alt=""
                        aria-hidden="true"
                        style={{
                            position: "absolute",
                            inset: 0,
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                            objectPosition,
                            opacity: activeLayer === layerIndex ? 1 : 0,
                            transition: "none",
                            display: "block",
                        }}
                    />
                ) : null
            )}
            <div
                aria-hidden="true"
                style={{
                    position: "absolute",
                    inset: 0,
                    zIndex: 1,
                    backgroundImage: `url('/images/${item.hoverImage}')`,
                    backgroundSize: styles.cardImage.backgroundSize,
                    backgroundPosition: styles.cardImage.backgroundPosition,
                    backgroundRepeat: styles.cardImage.backgroundRepeat,
                    opacity: isHovered ? 1 : 0,
                    transition: "opacity 0.3s ease",
                    pointerEvents: "none",
                }}
            />
            <span style={styles.tag}>{item.mode}</span>
        </div>
    );
}

export default function App() {

    const [activeSpot, setActiveSpot] = useState(null);
    const [hoveredCard, setHoveredCard] = useState(null);
    const [isTransitioning, setIsTransitioning] = useState(false);
    const [activeRole, setActiveRole] = useState(null);
    const [roleMotion, setRoleMotion] = useState(null);
    const [activeMapKey, setActiveMapKey] = useState("site");
    const [loadedMapKey, setLoadedMapKey] = useState(null);
    const [mapSlideDirection, setMapSlideDirection] = useState(1);
    const [activeLocationLogo, setActiveLocationLogo] = useState(null);
    const [activeSceneFurnitureSpot, setActiveSceneFurnitureSpot] = useState(null);
    const [viewportWidth, setViewportWidth] = useState(
        () => window.innerWidth
    );
    const [activeGalleryIndex, setActiveGalleryIndex] = useState(0);
    const navigate = useNavigate();
    const hideSpotTimer = useRef(null);
    const mapInfoTriggerRef = useRef(null);
    const hideLocationLogoTimer = useRef(null);
    const hideSceneFurnitureTimer = useRef(null);
    const roleMotionTimer = useRef(null);
    const fullImageSectionRef = useRef(null);
    const galleryTrackRef = useRef(null);
    const galleryScrollTimer = useRef(null);
    const mapAreaRef = useRef(null);
    const mapCanvasRef = useRef(null);
    const mapCarouselViewportRef = useRef(null);
    const mapCardRefs = useRef({});
    const [isFullImageInView, setIsFullImageInView] = useState(false);
    const [fullImageAnimationKey, setFullImageAnimationKey] = useState(0);
    const [mapInfoPosition, setMapInfoPosition] = useState(null);
    const [mapTrackOffset, setMapTrackOffset] = useState(0);
    const isMobile = viewportWidth < 720;
    const isTablet = viewportWidth >= 720 && viewportWidth < 1100;

    useLayoutEffect(() => {
        if ("scrollRestoration" in window.history) {
            window.history.scrollRestoration = "manual";
        }

        window.scrollTo({
            top: 0,
            left: 0,
            behavior: "auto",
        });
    }, []);

    const getMapInfoPositionFromTrigger = (triggerElement) => {
        if (!triggerElement) {
            return null;
        }

        const triggerRect = triggerElement.getBoundingClientRect();
        const infoWidth = 280;
        const infoHeight = 300;
        const margin = 16;
        const left = Math.min(
            triggerRect.right + mapInfoOffset.x,
            window.innerWidth - infoWidth - margin
        );
        const top = Math.min(
            triggerRect.top + mapInfoOffset.y,
            window.innerHeight - infoHeight - margin
        );

        return {
            left: `${Math.max(margin, left)}px`,
            top: `${Math.max(margin, top)}px`,
        };
    };

    const showMapInfo = (spot, triggerElement = null) => {
        if (hideSpotTimer.current) {
            clearTimeout(hideSpotTimer.current);
        }

        if (!isMobile) {
            if (triggerElement) {
                mapInfoTriggerRef.current = triggerElement;
                setMapInfoPosition(getMapInfoPositionFromTrigger(triggerElement));
            } else {
                mapInfoTriggerRef.current = null;
                setMapInfoPosition(getMapLayerPosition(spot));
            }
        }

        setActiveSpot(spot);
    };

    const scheduleHideMapInfo = () => {
        if (hideSpotTimer.current) {
            clearTimeout(hideSpotTimer.current);
        }

        hideSpotTimer.current = setTimeout(() => {
            mapInfoTriggerRef.current = null;
            setActiveSpot(null);
        }, 120);
    };

    const keepMapInfo = () => {
        if (hideSpotTimer.current) {
            clearTimeout(hideSpotTimer.current);
        }
    };

    const showLocationLogoInfo = (marker) => {
        if (!locationLogoAddresses[marker.key]) {
            return;
        }

        if (hideLocationLogoTimer.current) {
            clearTimeout(hideLocationLogoTimer.current);
        }

        setActiveLocationLogo(marker);
    };

    const scheduleHideLocationLogoInfo = () => {
        if (hideLocationLogoTimer.current) {
            clearTimeout(hideLocationLogoTimer.current);
        }

        hideLocationLogoTimer.current = setTimeout(() => {
            setActiveLocationLogo(null);
        }, 120);
    };

    const keepLocationLogoInfo = () => {
        if (hideLocationLogoTimer.current) {
            clearTimeout(hideLocationLogoTimer.current);
        }
    };

    const showSceneFurnitureInfo = (sceneKey, spot) => {
        if (hideSceneFurnitureTimer.current) {
            clearTimeout(hideSceneFurnitureTimer.current);
        }

        setActiveSceneFurnitureSpot({ ...spot, sceneKey });
    };

    const scheduleHideSceneFurnitureInfo = () => {
        if (hideSceneFurnitureTimer.current) {
            clearTimeout(hideSceneFurnitureTimer.current);
        }

        hideSceneFurnitureTimer.current = setTimeout(() => {
            setActiveSceneFurnitureSpot(null);
        }, 120);
    };

    const keepSceneFurnitureInfo = () => {
        if (hideSceneFurnitureTimer.current) {
            clearTimeout(hideSceneFurnitureTimer.current);
        }
    };

    const selectMapVariant = (mapKey) => {
        const currentIndex = mapVariants.findIndex((map) => map.key === activeMapKey);
        const nextIndex = mapVariants.findIndex((map) => map.key === mapKey);
        const nextMap = mapVariants[nextIndex];

        if (!nextMap || mapKey === activeMapKey) {
            return;
        }

        setMapSlideDirection(nextIndex > currentIndex ? 1 : -1);
        setLoadedMapKey(mapKey);
        setActiveMapKey(mapKey);
        setActiveSpot(null);
        setMapInfoPosition(null);
    };

    const preloadAndSelectMapVariant = (mapKey) => {
        const nextMap = mapVariants.find((map) => map.key === mapKey);

        if (!nextMap || mapKey === activeMapKey) {
            return;
        }

        const image = new Image();

        image.onload = () => selectMapVariant(mapKey);
        image.onerror = () => selectMapVariant(mapKey);
        image.src = `/images/${nextMap.image}`;
    };

    const scrollMapVariant = (direction) => {
        const currentIndex = mapVariants.findIndex((map) => map.key === activeMapKey);
        const nextIndex =
            (currentIndex + direction + mapVariants.length) % mapVariants.length;

        preloadAndSelectMapVariant(mapVariants[nextIndex].key);
    };

    const getMapLayerPosition = (spot) => {
        const mapCanvas = mapCanvasRef.current;

        if (!mapCanvas || !spot) {
            return null;
        }

        const canvasRect = mapCanvas.getBoundingClientRect();
        const leftRatio = parseFloat(spot.infoLeft) / 100;
        const topRatio = parseFloat(spot.infoTop) / 100;

        if (Number.isNaN(leftRatio) || Number.isNaN(topRatio)) {
            return null;
        }

        return {
            left: `${canvasRect.left + canvasRect.width * leftRatio}px`,
            top: `${canvasRect.top + canvasRect.height * topRatio}px`,
        };
    };

    const selectRole = (roleKey) => {
        if (roleKey === activeRole) {
            return;
        }

        if (roleMotionTimer.current) {
            clearTimeout(roleMotionTimer.current);
        }

        setActiveRole(roleKey);
        setRoleMotion(roleKey);
        roleMotionTimer.current = setTimeout(() => {
            setRoleMotion(null);
        }, 660);
    };

    const resetRole = () => {
        if (roleMotionTimer.current) {
            clearTimeout(roleMotionTimer.current);
        }

        setRoleMotion(null);
        setActiveRole(null);
    };

    const scrollGallery = (direction) => {
        const nextIndex = Math.min(
            Math.max(activeGalleryIndex + direction, 0),
            galleryImages.length - 1
        );
        const item = galleryTrackRef.current?.children[nextIndex];

        if (galleryScrollTimer.current) {
            clearTimeout(galleryScrollTimer.current);
        }

        setActiveGalleryIndex(nextIndex);
        item?.scrollIntoView({
            behavior: "smooth",
            block: "nearest",
            inline: "center",
        });

        galleryScrollTimer.current = setTimeout(() => {
            galleryScrollTimer.current = null;
            setActiveGalleryIndex(nextIndex);
        }, 420);
    };

    const selectGalleryImage = (index) => {
        const item = galleryTrackRef.current?.children[index];

        if (galleryScrollTimer.current) {
            clearTimeout(galleryScrollTimer.current);
        }

        setActiveGalleryIndex(index);
        item?.scrollIntoView({
            behavior: "smooth",
            block: "nearest",
            inline: "center",
        });

        galleryScrollTimer.current = setTimeout(() => {
            galleryScrollTimer.current = null;
            setActiveGalleryIndex(index);
        }, 420);
    };

    const updateGalleryIndex = () => {
        const track = galleryTrackRef.current;

        if (!track) {
            return;
        }

        if (galleryScrollTimer.current) {
            return;
        }

        const trackCenter = track.scrollLeft + track.clientWidth / 2;
        let closestIndex = 0;
        let closestDistance = Number.POSITIVE_INFINITY;

        Array.from(track.children).forEach((item, index) => {
            const itemCenter = item.offsetLeft + item.clientWidth / 2;
            const distance = Math.abs(trackCenter - itemCenter);

            if (distance < closestDistance) {
                closestDistance = distance;
                closestIndex = index;
            }
        });

        setActiveGalleryIndex(closestIndex);
    };

    useEffect(() => {
        const targets = document.querySelectorAll(".reveal");

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                    }
                });
            },
            { threshold: 0.18 }
        );

        targets.forEach((target) => observer.observe(target));

        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        const target = fullImageSectionRef.current;

        if (!target) {
            return undefined;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                setIsFullImageInView((wasInView) => {
                    if (entry.isIntersecting && !wasInView) {
                        setFullImageAnimationKey((key) => key + 1);
                    }

                    return entry.isIntersecting;
                });
            },
            { threshold: 0.3 }
        );

        observer.observe(target);

        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        const handleResize = () => {
            setViewportWidth(window.innerWidth);
        };

        window.addEventListener("resize", handleResize);

        return () => window.removeEventListener("resize", handleResize);
    }, []);

    useEffect(() => {
        return () => {
            if (roleMotionTimer.current) {
                clearTimeout(roleMotionTimer.current);
            }

            if (hideLocationLogoTimer.current) {
                clearTimeout(hideLocationLogoTimer.current);
            }

            if (hideSceneFurnitureTimer.current) {
                clearTimeout(hideSceneFurnitureTimer.current);
            }

            if (galleryScrollTimer.current) {
                clearTimeout(galleryScrollTimer.current);
            }
        };
    }, []);

    useEffect(() => {
        if (!activeSpot || isMobile) {
            return undefined;
        }

        const updateMapInfoPosition = () => {
            setMapInfoPosition(
                getMapInfoPositionFromTrigger(mapInfoTriggerRef.current) ??
                    getMapLayerPosition(activeSpot)
            );
        };

        updateMapInfoPosition();

        const resizeObserver = new ResizeObserver(updateMapInfoPosition);

        if (mapAreaRef.current) {
            resizeObserver.observe(mapAreaRef.current);
        }

        if (mapCanvasRef.current) {
            resizeObserver.observe(mapCanvasRef.current);
        }

        window.addEventListener("resize", updateMapInfoPosition);
        window.addEventListener("scroll", updateMapInfoPosition, { passive: true });

        return () => {
            resizeObserver.disconnect();
            window.removeEventListener("resize", updateMapInfoPosition);
            window.removeEventListener("scroll", updateMapInfoPosition);
        };
    }, [activeSpot, isMobile, viewportWidth]);

    const goToAboutPage = () => {
        setIsTransitioning(true);

        setTimeout(() => {
            navigate("/about");
        }, 650);
    };

    const goToSpacesPage = () => {
        setIsTransitioning(true);

        setTimeout(() => {
            navigate("/spaces");
        }, 650);
    };

    const goToProductsPage = () => {
        setIsTransitioning(true);

        setTimeout(() => {
            navigate("/products");
        }, 650);
    };

    const goToFurniturePage = (furnitureId) => {
        setIsTransitioning(true);

        setTimeout(() => {
            navigate(`/furniture/${furnitureId}`);
        }, 650);
    };

    const roleScenarios = {
        elder: {
            label: "被照顧者",
            image: "老人.jpg",
            summary: "長者需要的是在日常裡能被看見、被陪伴、也保有自主的生活節奏。",
            points: [
                "用餐、散步與休息的路徑中，可以自然遇見熟悉的人。",
                "身體狀態改變時，附近就有可停留、等待與協助的空間。",
                "照顧不只發生在房內，也分散到廚房、客廳與庭院。",
            ],
        },
        migrant: {
            label: "移工看護",
            image: "移工.jpg",
            summary: "移工看護需要的不只是工作場所，也需要能短暫喘息、整理自己，並和他人建立支持關係的生活節點。",
            points: [
                "照護之間有可坐下、喝水、收納與暫停的地方。",
                "保留安靜角落，也提供可以和鄰里互動的共享空間。",
                "讓照顧者在陪伴他人的同時，也能被空間溫柔支持。",
            ],
        },
    };
    const activeRoleData = activeRole ? roleScenarios[activeRole] : null;
    const inactiveRole = activeRole === "elder" ? "migrant" : "elder";

    const livingModes = [
        {
            title: "移工宿舍",
            room: "共享廚房 / 餐桌",
            mode: "Gather",
            price: "$7,500／月  起",
            image: "移工.png",
            hoverImage: "plan-16.png",
            description: "以共同吃飯作為關係開始的地方，讓陌生人慢慢變成熟悉的人。",
        },
        {
            title: "短期照護房",
            room: "閱讀角 / 休息區",
            mode: "Stay",
            price: "$5,000／日  起+ $3,000／日看護費",
            image: "短期.png",
            hoverImage: "plan-17.png",
            description: "提供低干擾的停留空間，讓長者與移工可以各自安靜，也能彼此看見。",
        },
        {
            title: "長期共居房",
            room: "模組房型 / 臨時住宿",
            mode: "Live",
            price: "$80,000／月  起  ",
            image: "長期.png",
            hoverImage: "plan-18.png",
            description: "依照不同使用者需求，提供短住、共居與照顧支援的空間組合。",
        },
    ];

    const productCards = [
        {
            id: "bedroom-cabinet",
            title: "臥室系統櫃",
            price: "依需求報價",
            image: "隔簾gif.gif",
            hoverImage: "隔簾.png",
        },
        {
            id: "herbal-cabinet",
            title: "藥膳櫃",
            price: "依需求報價",
            image: "藥櫃gif.gif",
            hoverImage: "藥膳櫃.png",
        },
        {
            id: "wash-cabinet",
            title: "盥洗櫃",
            price: "依需求報價",
            image: "廁櫃gif.gif",
            hoverImage: "廁所.png",
        },
    ];

    const galleryImages = [
        "room-08.png",
        "room-09.png",
        "room-10.png",
        "room-11.png",
        "room-12.png",
        "room-13.png",
        "room-14.png",
        "room-15.png",
    ];
    const galleryActivityLabels = [
        "眺望中庭",
        "共享用餐",
        "客廳休憩",
        "共食交流",
        "安靜休息",
        "生活收納",
        "照護停留",
        "私密休息",
    ];
   

    const mapSpots = [
        {
            id: "kitchen",
            title: "共享廚房",
            text: "長者與移工可以一起備餐、用餐，在日常裡自然建立熟悉感。",
            top: "72%",
            left: "35%",
            infoTop: "60%",
            infoLeft: "23%",
            image: "room-11.png"
        },
        {
            id: "living",
            title: "共用客廳",
            text: "提供聊天、閱讀、等待與休息的空間，讓生活片段彼此串連。",
            top: "58%",
            left: "67%",
            infoTop: "50%",
            infoLeft: "80%",
            image: "room-10.png"
        },
        {
            id: "rest",
            title: "休息空間",
            text: "提供能暫停與安靜停留的角落，支持照顧者與被照顧者的節奏。",
            top: "25%",
            left: "42%",
            infoTop: "28%",
            infoLeft: "30%",
            image: "room-12.png"
        },
        {
            id: "rest",
            title: "臥房",
            text: "以柔和、可調整的配置回應不同照護與居住需求。",
            top: "45%",
            left: "40%",
            infoTop: "55%",
            infoLeft: "52%",
            image: "room-08.png"
        },
        {
            id: "rest",
            title: "衛浴空間",
            text: "整合收納與輔助使用需求，讓日常照護更順手。",
            top: "55%",
            left: "60%",
            infoTop: "50%",
            infoLeft: "48%",
            image: "room-09.png"
        },
        {
            id: "rest",
            title: "移工宿舍",
            text: "提供移工看護可休息、收納與建立支持關係的生活位置。",
            top: "55%",
            left: "35%",
            infoTop: "55%",
            infoLeft: "23%",
            image: "room-13.png"
        },
        {
            id: "rest",
            title: "短期照護房",
            text: "提供短住與照護支援，讓停留更有彈性。",
            top: "60%",
            left: "50%",
            infoTop: "70%",
            infoLeft: "63%",
            image: "room-14.png"
        },
        {
            id: "rest",
            title: "長期共居房",
            text: "回應長期居住與陪伴需求，讓照顧分散在日常裡。",
            top: "35%",
            left: "50%",
            infoTop: "25%",
            infoLeft: "62%",
            image: "room-15.png"
        },
    ];
    const mapVariants = [
        {
            key: "site",
            label: "基地空間圖",
            image: "spacemap.png",
            alt: "基地空間圖",
            aspectRatio: "11214 / 4267",
            spots: mapSpots,
        },
        {
            key: "station",
            label: "火車站底圖",
            image: "火車站底圖.png",
            alt: "火車站底圖",
            aspectRatio: "2394 / 901",
            spots: [
                {
                    id: "station-entry",
                    title: "頠??亙",
                    text: "?臭??箸????颲刻??孵???瘣餌?暺?",
                    top: "57%",
                    left: "18%",
                    infoTop: "44%",
                    infoLeft: "24%",
                    image: "room-08.png"
                },
                {
                    id: "station-plaza",
                    title: "??撱?",
                    text: "???剜??????蝛輯????曉??",
                    top: "40%",
                    left: "42%",
                    infoTop: "30%",
                    infoLeft: "48%",
                    image: "room-10.png"
                },
                {
                    id: "station-edge",
                    title: "銵?隞",
                    text: "銝脫?券?銵??撣豢????臬辣隡詨?望暑??",
                    top: "66%",
                    left: "70%",
                    infoTop: "54%",
                    infoLeft: "78%",
                    image: "room-13.png"
                },
            ],
        },
        {
            key: "furniture-scene-04",
            label: "家具情境圖-04",
            image: "家具情境圖-04.png",
            alt: "家具情境圖-04",
            aspectRatio: "16 / 9",
            furnitureSpots: [
                {
                    name: "臥室系統櫃",
                    gif: "隔簾gif.gif",
                    top: "35%",
                    left: "48%",
                    infoTop: "48%",
                    infoLeft: "50%",
                },
            ],
            spots: [],
        },
        {
            key: "furniture-scene-05",
            label: "家具情境圖-05",
            image: "家具情境圖-05.png",
            alt: "家具情境圖-05",
            aspectRatio: "16 / 9",
            furnitureSpots: [
                {
                    name: "臥室系統櫃",
                    gif: "隔簾gif.gif",
                    top: "30%",
                    left: "54%",
                    infoTop: "44%",
                    infoLeft: "52%",
                },
            ],
            spots: [],
        },
        {
            key: "furniture-scene-06",
            label: "家具情境圖-06",
            image: "家具情境圖-06.png",
            alt: "家具情境圖-06",
            aspectRatio: "16 / 9",
            furnitureSpots: [
                {
                    name: "臥室系統櫃",
                    gif: "隔簾gif.gif",
                    top: "40%",
                    left: "50%",
                    infoTop: "53%",
                    infoLeft: "48%",
                },
            ],
            spots: [],
        },
        {
            key: "furniture-scene-07",
            label: "家具情境圖-07",
            image: "家具情境圖-07.png",
            alt: "家具情境圖-07",
            aspectRatio: "16 / 9",
            furnitureSpots: [
                {
                    name: "臥室系統櫃",
                    gif: "隔簾gif.gif",
                    top: "40%",
                    left: "67%",
                    infoTop: "54%",
                    infoLeft: "62%",
                },
            ],
            spots: [],
        },
        {
            key: "furniture-scene-08",
            label: "家具情境圖-08",
            image: "家具情境圖-08.png",
            alt: "家具情境圖-08",
            aspectRatio: "16 / 9",
            furnitureSpots: [
                {
                    name: "盥洗櫃",
                    gif: "廁櫃gif.gif",
                    top: "55%",
                    left: "66%",
                    infoTop: "42%",
                    infoLeft: "46%",
                },
            ],
            spots: [],
        },
        {
            key: "furniture-scene-09",
            label: "家具情境圖-09",
            image: "家具情境圖-09.png",
            alt: "家具情境圖-09",
            aspectRatio: "16 / 9",
            furnitureSpots: [
                {
                    name: "盥洗櫃",
                    gif: "廁櫃gif.gif",
                    top: "55%",
                    left: "72%",
                    infoTop: "42%",
                    infoLeft: "48%",
                },
            ],
            spots: [],
        },
    ];
    const siteMapVariant = mapVariants.find((map) => map.key === "site") ?? mapVariants[0];
    const expandedSceneOrder = [
        "furniture-scene-06",
        "furniture-scene-08",
        "furniture-scene-04",
        "furniture-scene-09",
        "furniture-scene-07",
        "furniture-scene-05",
    ];
    const expandedSceneMaps = expandedSceneOrder
        .map((sceneKey) => mapVariants.find((map) => map.key === sceneKey))
        .filter(Boolean);
    const activeMapVariant =
        mapVariants.find((map) => map.key === activeMapKey) ?? mapVariants[0];
    const activeMapIndex = mapVariants.findIndex((map) => map.key === activeMapVariant.key);
    const isActiveMapLoaded = loadedMapKey === activeMapVariant.key;

    const centerActiveMapCard = () => {
        const viewport = mapCarouselViewportRef.current;
        const activeCard = mapCardRefs.current[activeMapVariant.key];

        if (!viewport || !activeCard) {
            return;
        }

        const viewportCenter = viewport.clientWidth / 2;
        const cardCenter = activeCard.offsetLeft + activeCard.offsetWidth / 2;

        setMapTrackOffset(viewportCenter - cardCenter);
    };

    useLayoutEffect(() => {
        centerActiveMapCard();

        const resizeObserver = new ResizeObserver(centerActiveMapCard);

        if (mapCarouselViewportRef.current) {
            resizeObserver.observe(mapCarouselViewportRef.current);
        }

        Object.values(mapCardRefs.current).forEach((card) => {
            if (card) {
                resizeObserver.observe(card);
            }
        });

        window.addEventListener("resize", centerActiveMapCard);

        return () => {
            resizeObserver.disconnect();
            window.removeEventListener("resize", centerActiveMapCard);
        };
    }, [activeMapVariant.key, viewportWidth]);

    return (
        <main
            style={{
                ...styles.page,
                ...(isMobile ? styles.pageMobile : null),
            }}
        >
         <div
                style={{
                    ...styles.pageTransition,
                    transform: isTransitioning ? "translateX(0)" : "translateX(100%)",
                }}
            >
                <span style={styles.transitionText}>A PART, NOT APART</span>
            </div>
            <header
                style={{
                    ...styles.header,
                    ...(isTablet ? styles.headerTablet : null),
                    ...(isMobile ? styles.headerMobile : null),
                }}
            >
                <div style={styles.logo}>A PART, NOT APART</div>
                <nav
                    style={{
                        ...styles.nav,
                        ...(isTablet ? styles.navTablet : null),
                        ...(isMobile ? styles.navMobile : null),
                    }}
                >
                    <a href="#situations" style={styles.link}>需求情境</a>
                    <a href="#about" style={styles.link}>關於我們</a>
                    <a href="#spaces" style={styles.link}>生活場景</a>
                    <a href="#housing" style={styles.link}>生活模式</a>
                </nav>
            </header>

            <section
                className="reveal"
                style={{
                    ...styles.hero,
                    ...(isMobile ? styles.heroMobile : null),
                }}
            >
                <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="auto"
                    style={styles.heroMedia}
                >
                    <source src="/videos/住宅影片.mp4" type="video/mp4" />
                </video>
                <div style={styles.heroOverlay}></div>

                <div
                    style={{
                        ...styles.heroContent,
                        ...(isMobile ? styles.heroContentMobile : null),
                    }}
                >
                    <p style={{ ...styles.kickerLight, ...styles.heroKicker }}>長者 · 移工 · 共居生活</p>
                    <h1
                        style={{
                            ...styles.heroTitle,
                            ...(isMobile ? styles.heroTitleMobile : null),
                        }}
                    >
                        在有限空間裡，重新找到彼此照顧的方式。
                    </h1>
                    <p style={styles.heroIntro}>
                        一個結合居住、停留、共食與陪伴的生活提案，讓不同背景的人在日常中慢慢建立關係。
                    </p>
                </div>
            </section>

            <section
                id="about"
                className="reveal"
                style={{
                    ...styles.aboutSection,
                    ...(isMobile || isTablet ? styles.aboutSectionStack : null),
                }}
            >
                <div
                    style={{
                        ...styles.aboutVisual,
                        ...(isMobile ? styles.aboutVisualMobile : null),
                    }}
                >
                    <img
                        src="/images/about.png"
                        alt="A Part Not Apart"
                        style={styles.aboutImage}
                    />
                </div>

                <div
                    style={{
                        ...styles.aboutText,
                        ...(isMobile ? styles.aboutTextMobile : null),
                    }}
                >
                </div>

                <div
                    style={{
                        ...styles.aboutOverlay,
                        ...(isMobile || isTablet ? styles.aboutOverlayStack : null),
                    }}
                >
                    <img
                        src="/images/底圖16.png"
                        alt=""
                        aria-hidden="true"
                        style={styles.aboutOverlayImage}
                    />
                    <img
                        src="/images/19.png"
                        alt=""
                        aria-hidden="true"
                        style={styles.aboutDecoration19}
                    />
                    <img
                        src="/images/23.png"
                        alt=""
                        aria-hidden="true"
                        style={styles.aboutDecoration23}
                    />

                    <div
                        style={{
                            ...styles.aboutOverlayText,
                            ...(isMobile ? styles.aboutOverlayTextMobile : null),
                        }}
                    >
                        <p style={styles.kicker}>ABOUT US</p>
                        <h2 style={{ ...styles.sectionTitle, fontSize: "40px" }}>A Part, Not Apart</h2>
                        <p style={styles.aboutDescription}>
                            我們相信，共居不是把不同的人放在同一棟建築裡，而是透過空間設計，讓生活中的相遇、協助與陪伴變得自然。
                        </p>

                    </div>
                </div>
            </section>

            <section
                id="situations"
                className="reveal"
                style={{
                    ...styles.situationSection,
                    ...(isMobile ? styles.sectionMobile : null),
                }}
            >
                <div
                    className="role-stage"
                    style={{
                        ...styles.roleStage,
                        ...(isMobile ? styles.roleStageMobile : null),
                    }}
                    onClick={() => {
                        if (activeRoleData) {
                            resetRole();
                        }
                    }}
                >
                    <div style={styles.roleIntro}>
                        <h2 style={styles.roleTitle}>誰會需要這樣的共居生活？</h2>
                        <p style={styles.roleIntroText}>
                            這不是單一房型的答案，而是幾種會在日常裡彼此靠近的生活情境。
                        </p>
                    </div>

                    {!activeRoleData ? (
                        <div
                            className="situation-piece role-choice-stable"
                            style={{
                                ...styles.roleChoiceGrid,
                                ...(isMobile ? styles.roleChoiceGridMobile : null),
                            }}
                        >
                            {Object.entries(roleScenarios).map(([roleKey, role]) => (
                                <button
                                    key={roleKey}
                                    type="button"
                                    className="role-choice-card"
                                    style={{
                                        ...styles.roleChoiceCard,
                                        ...(isMobile ? styles.roleChoiceCardMobile : null),
                                    }}
                                    onClick={(event) => {
                                        event.stopPropagation();
                                        selectRole(roleKey);
                                    }}
                                >
                                    <img
                                        src={`/images/${role.image}`}
                                        alt={role.label}
                                        style={styles.roleImage}
                                    />
                                    <span style={styles.roleImageVeil} />
                                    <span style={styles.roleChoiceFrame} />
                                    <span style={styles.roleChoiceLabel}>{role.label}</span>
                                </button>
                            ))}
                        </div>
                    ) : (
                        <div
                            className={`situation-piece role-detail-stable${roleMotion ? ` role-motion role-motion-${roleMotion}` : ""}`}
                            style={{
                                ...styles.roleDetailLayout,
                                ...(activeRole === "migrant" ? styles.roleDetailLayoutReverse : null),
                                ...(isMobile ? styles.roleDetailLayoutMobile : null),
                            }}
                        >
                            {activeRole === "migrant" && (
                                <button
                                    type="button"
                                    style={{
                                        ...styles.roleSideCard,
                                        ...(isMobile ? styles.roleSideCardMobile : null),
                                    }}
                                    onClick={(event) => {
                                        event.stopPropagation();
                                        selectRole(inactiveRole);
                                    }}
                                >
                                    <img
                                        src={`/images/${roleScenarios[inactiveRole].image}`}
                                        alt={roleScenarios[inactiveRole].label}
                                        style={styles.roleImage}
                                    />
                                </button>
                            )}

                            <article
                                style={{
                                    ...styles.roleDetailPanel,
                                    ...(isMobile ? styles.roleDetailPanelMobile : null),
                                }}
                                onClick={(event) => event.stopPropagation()}
                            >
                                {Object.entries(roleScenarios).map(([roleKey, role]) => (
                                    <img
                                        key={roleKey}
                                        src={`/images/${role.image}`}
                                        alt=""
                                        aria-hidden="true"
                                        style={{
                                            ...styles.roleDetailBackground,
                                            opacity: activeRole === roleKey ? 1 : 0,
                                        }}
                                    />
                                ))}
                                <span style={styles.roleDetailOverlay} />

                                <div style={styles.roleDetailContent}>
                                    <h3 style={styles.roleDetailHeading}>{activeRoleData.label}</h3>
                                    <p style={styles.roleDetailSummary}>{activeRoleData.summary}</p>
                                    <div style={styles.rolePointList}>
                                        {activeRoleData.points.map((point) => (
                                            <p key={point} style={styles.rolePoint}>
                                                {point}
                                            </p>
                                        ))}
                                    </div>
                                </div>
                            </article>

                            {activeRole === "elder" && (
                                <button
                                    type="button"
                                    style={{
                                        ...styles.roleSideCard,
                                        ...(isMobile ? styles.roleSideCardMobile : null),
                                    }}
                                    onClick={(event) => {
                                        event.stopPropagation();
                                        selectRole(inactiveRole);
                                    }}
                                >
                                    <img
                                        src={`/images/${roleScenarios[inactiveRole].image}`}
                                        alt={roleScenarios[inactiveRole].label}
                                        style={styles.roleImage}
                                    />
                                </button>
                            )}
                        </div>
                    )}
                </div>
            </section>

            <section
                ref={fullImageSectionRef}
                className="reveal"
                style={{
                    ...styles.fullImageSection,
                    ...(isMobile ? styles.fullImageSectionMobile : null),
                }}
            >
                <img
                    src="/images/底圖6.png"
                    alt="?勗??暑???潸票"
                    style={styles.fullImage}
                />
                <svg
                    style={{
                        ...styles.fullImagePathText,
                        ...(isMobile ? styles.fullImagePathTextMobile : null),
                    }}
                    viewBox="0 0 1500 260"
                    aria-hidden="true"
                >
                    <defs>
                        <path
                            id="home-sweat-path"
                            d="M 55 98 C 215 6 320 18 485 118 S 790 150 945 94 S 1200 44 1445 118"
                        />
                        <clipPath id="home-sweat-clip" clipPathUnits="userSpaceOnUse">
                            <rect
                                key={fullImageAnimationKey}
                                x="0"
                                y="0"
                                width="0"
                                height="260"
                            >
                                {isFullImageInView && (
                                    <>
                                        <animate
                                            attributeName="x"
                                            values="0;0;0;1500"
                                            keyTimes="0;0.72;0.9;1"
                                            dur="7s"
                                            repeatCount="indefinite"
                                        />
                                        <animate
                                            attributeName="width"
                                            values="0;1500;1500;1500"
                                            keyTimes="0;0.72;0.9;1"
                                            dur="7s"
                                            repeatCount="indefinite"
                                        />
                                    </>
                                )}
                            </rect>
                        </clipPath>
                    </defs>
                    <text
                        clipPath="url(#home-sweat-clip)"
                        style={styles.fullImagePathTextContent}
                    >
                        <textPath
                            className="full-image-path-marquee"
                            href="#home-sweat-path"
                            startOffset="0"
                        >
                            Home sweat home sweat home! There's No Place Like Home!
                        </textPath>
                    </text>
                </svg>
            </section>

            <section
                className="reveal"
                style={{
                    ...styles.overviewSection,
                    ...(isMobile ? styles.overviewSectionMobile : null),
                }}
            >
                <video
                    src="/videos/住宅影片-2.mp4"
                    autoPlay
                    muted
                    loop
                    playsInline
                    style={styles.overviewVideo}
                />
                <div style={styles.overviewOverlay} />
                <div style={styles.overviewContent}>
                    <p style={styles.kickerLight}>SYSTEM OVERVIEW</p>
                    <h2 style={styles.darkTitle}>這裡可以滿足你的所需</h2>
                </div>
            </section>

            <section
                className="reveal"
                style={{
                    ...styles.galleryIntroSection,
                    ...(isMobile ? styles.galleryIntroSectionMobile : null),
                }}
            >
                <img
                    src="/images/底圖7.png"
                    alt=""
                    aria-hidden="true"
                    style={styles.galleryIntroBackground}
                />
                <div
                    style={{
                        ...styles.galleryIntro,
                        ...(isMobile ? styles.galleryIntroMobile : null),
                    }}
                >
                    <h2 style={styles.galleryIntroTitle}>在這你可以體驗更完整的生活</h2>
                    <p style={styles.galleryIntroText}>
                        從共食、休憩到日常交流，這裡不只是單一功能的空間，而是將不同生活片段溫柔串連起來的共同客廳。人們可以一起用餐、聊天、閱讀、休息，也可以只是安靜地停留在角落。空間提供開放卻不強迫的互動方式，讓長者、照顧者與移工都能依照自己的節奏參與其中，在日常陪伴中建立熟悉感與安全感，找到最適合自己的生活位置。
                    </p>
                </div>
            </section>

            <section
                className="reveal"
                style={{
                    ...styles.roomGallerySection,
                    ...(isMobile ? styles.roomGallerySectionMobile : null),
                }}
            >
                <div
                    className="room-gallery-track"
                    ref={galleryTrackRef}
                    style={styles.roomGalleryTrack}
                    onScroll={updateGalleryIndex}
                >
                    {galleryImages.map((image, index) => (
                        <figure
                            key={image}
                            role="button"
                            tabIndex={0}
                            style={{
                                ...styles.roomGalleryItem,
                                ...(index === activeGalleryIndex
                                    ? styles.roomGalleryItemActive
                                    : styles.roomGalleryItemInactive),
                                ...(index === 0 ? styles.roomGalleryItemFirst : null),
                                ...(index === galleryImages.length - 1 ? styles.roomGalleryItemLast : null),
                                ...(isMobile ? styles.roomGalleryItemMobile : null),
                            }}
                            onClick={() => selectGalleryImage(index)}
                            onKeyDown={(event) => {
                                if (event.key === "Enter" || event.key === " ") {
                                    event.preventDefault();
                                    selectGalleryImage(index);
                                }
                            }}
                            aria-label={`查看共居空間照片 ${index + 1}`}
                        >
                            <img
                                src={`/images/${image}`}
                                alt={`共居空間照片 ${index + 1}`}
                                style={styles.roomGalleryImage}
                            />
                            <span
                                aria-hidden="true"
                                style={{
                                    ...styles.roomGalleryInactiveVeil,
                                    ...(index === activeGalleryIndex
                                        ? styles.roomGalleryInactiveVeilHidden
                                        : null),
                                }}
                            />
                            <span
                                aria-hidden="true"
                                style={{
                                    ...styles.roomGalleryActivityLabel,
                                    ...(index === activeGalleryIndex
                                        ? styles.roomGalleryActivityLabelHidden
                                        : null),
                                }}
                            >
                                {galleryActivityLabels[index]}
                            </span>
                        </figure>
                    ))}
                </div>
                <div style={styles.roomGalleryControls}>
                    <button
                        type="button"
                        aria-label="上一張照片"
                        style={{
                            ...styles.roomGalleryButton,
                            ...(activeGalleryIndex === 0 ? styles.roomGalleryButtonDisabled : null),
                        }}
                        onClick={() => scrollGallery(-1)}
                        disabled={activeGalleryIndex === 0}
                    >
                        {"‹"}
                    </button>
                    <div style={styles.roomGalleryProgress} aria-hidden="true">
                        {galleryImages.map((image, index) => (
                            <span
                                key={`${image}-dot`}
                                style={{
                                    ...styles.roomGalleryDot,
                                    ...(index === activeGalleryIndex ? styles.roomGalleryDotActive : null),
                                }}
                            />
                        ))}
                    </div>
                    <button
                        type="button"
                        aria-label="下一張照片"
                        style={{
                            ...styles.roomGalleryButton,
                            ...(activeGalleryIndex === galleryImages.length - 1
                                ? styles.roomGalleryButtonDisabled
                                : null),
                        }}
                        onClick={() => scrollGallery(1)}
                        disabled={activeGalleryIndex === galleryImages.length - 1}
                    >
                        {"›"}
                    </button>
                </div>
            </section>

            <section
                id="housing"
                className="reveal"
                style={{
                    ...styles.housingSection,
                    ...(isMobile ? styles.sectionMobile : null),
                }}
            >
                <span
                    aria-hidden="true"
                    style={{
                        ...styles.housingBackgroundWord,
                        ...(isMobile ? styles.housingBackgroundWordMobile : null),
                    }}
                >
                    A part , not Apart
                </span>
                <svg
                    aria-hidden="true"
                    style={{
                        ...styles.housingMarquee,
                        ...(isMobile ? styles.housingMarqueeMobile : null),
                    }}
                    viewBox="0 0 960 190"
                >
                    <defs>
                        <path
                            id="living-mode-marquee-path"
                            d="M 0 94 C 160 8 260 8 402 94 S 654 166 810 86 S 1040 24 1160 88"
                        />
                    </defs>
                    <text style={styles.housingMarqueeText}>
                        <textPath href="#living-mode-marquee-path" startOffset="-45%">
                            <animate
                                attributeName="startOffset"
                                from="-45%"
                                to="100%"
                                dur="11s"
                                repeatCount="indefinite"
                            />
                            Home sweat home sweat home! There's No Place Like Home!
                        </textPath>
                    </text>
                </svg>
                <div
                    style={{
                        ...styles.sectionHeader,
                        ...styles.housingHeaderBlock,
                        ...styles.housingLayer,
                        ...(isMobile ? styles.housingHeaderBlockMobile : null),
                    }}
                >
                    <p
                        style={{
                            ...styles.kicker,
                            color: "#F5F1E8",
                        }}
                    >
                        LIVING MODES
                    </p>
                    <h2
                        style={{
                            ...styles.sectionTitle,
                            ...styles.spatialTitle,
                            ...(isMobile ? styles.spatialTitleMobile : null),
                            color: "#FFFFFF",
                        }}
                    >
                        我們提供的生活模式
                    </h2>
                </div>

                <div
                    style={{
                        ...styles.cardGrid,
                        ...styles.housingLayer,
                        ...(isTablet ? styles.gridTwoColumns : null),
                        ...(isMobile ? styles.gridOneColumn : null),
                    }}
                >
                    {livingModes.map((item, index) => {
                        const cardKey = `living-primary-${index}`;

                        return (
                        <article
                            key={cardKey}
                            style={styles.card}
                            onClick={goToProductsPage}
                        >
                            <div style={styles.cardImageShell}>
                                <div
                                    style={{
                                        ...styles.cardImage,
                                        ...(isMobile ? styles.cardImageMobile : null),
                                        backgroundImage:
                                            hoveredCard === cardKey
                                                ? `url('/images/${item.hoverImage}')`
                                                : `url('/images/${item.image}')`,
                                    }}
                                    onMouseEnter={() => setHoveredCard(cardKey)}
                                    onMouseLeave={() => setHoveredCard(null)}
                                >
                                    <span style={styles.tag}>{item.mode}</span>
                                </div>
                            </div>
                            <div style={styles.cardContent}>
                                <p style={styles.room}>{item.room}</p>
                                <h3 style={styles.cardTitle}>{item.title}</h3>
                                <p style={styles.cardDescription}>{item.description}</p>
                                <div style={styles.cardPriceRow}>
                                    <span style={styles.cardPrice}>{item.price}</span>
                                </div>
                            </div>
                        </article>
                        );
                    })}
                </div>

                <div
                    style={{
                        ...styles.housingExtraArea,
                        ...styles.housingLayer,
                    }}
                >
                    <div
                        style={{
                            ...styles.cardGrid,
                            ...(isTablet ? styles.gridTwoColumns : null),
                            ...(isMobile ? styles.gridOneColumn : null),
                        }}
                    >
                        {livingModes.map((item, index) => {
                            const cardKey = `living-extra-${index}`;
                            const productCard = productCards[index] ?? item;

                            return (
                            <article
                                key={cardKey}
                                style={styles.card}
                                onClick={() => goToFurniturePage(productCard.id)}
                            >
                                <div style={styles.cardImageShell}>
                                    <FurnitureProductCardImage
                                        cardKey={cardKey}
                                        index={index}
                                        item={{ ...item, hoverImage: productCard.hoverImage }}
                                        productImage={productCard.image}
                                        isMobile={isMobile}
                                        hoveredCard={hoveredCard}
                                        setHoveredCard={setHoveredCard}
                                        styles={styles}
                                    />
                                </div>
                                <div style={styles.cardContent}>
                                    <p style={styles.room}>{item.room}</p>
                                    <h3 style={styles.cardTitle}>{productCard.title}</h3>
                                    <p style={styles.cardDescription}>{item.description}</p>
                                    <div style={styles.cardPriceRow}>
                                        <span style={styles.cardPrice}>{productCard.price}</span>
                                    </div>
                                </div>
                            </article>
                            );
                        })}
                    </div>
                </div>
            </section>

            <section
                id="spaces"
                className="reveal"
                style={styles.spaceSection}
            >
                <div
                    ref={mapAreaRef}
                    style={{
                        ...styles.expandedSpaceArea,
                        ...(isMobile ? styles.expandedSpaceAreaMobile : null),
                    }}
                >
                    <div
                        style={{
                            ...styles.expandedPlanRow,
                            ...(isMobile ? styles.expandedPlanRowMobile : null),
                        }}
                    >
                        <div
                            style={{
                                ...styles.expandedPlanFrame,
                                ...(isMobile ? styles.expandedPlanFrameMobile : null),
                            }}
                        >
                            <img
                                src={`/images/${siteMapVariant.image}`}
                                alt={siteMapVariant.alt}
                                style={styles.expandedPlanImage}
                            />
                            {siteMapVariant.spots.map((spot, index) => (
                                <button
                                    key={`${spot.id}-${index}`}
                                    className="map-hotspot"
                                    style={{
                                        ...styles.mapButton,
                                        ...(isMobile ? styles.mapButtonMobile : null),
                                        top: spot.top,
                                        left: spot.left,
                                    }}
                                    onMouseEnter={(event) => showMapInfo(spot, event.currentTarget)}
                                    onClick={(event) => {
                                        event.stopPropagation();
                                        showMapInfo(spot, event.currentTarget);
                                    }}
                                    onMouseLeave={scheduleHideMapInfo}
                                    aria-label={`查看${spot.title}`}
                                />
                            ))}
                        </div>

                        <div
                            style={{
                                ...styles.spatialTextOverlay,
                                ...styles.expandedPlanTitleBox,
                                ...(isMobile ? styles.spatialTextOverlayMobile : null),
                                ...(isMobile ? styles.expandedPlanTitleBoxMobile : null),
                            }}
                        >
                            <p
                                style={{
                                    ...styles.kicker,
                                    color: "#F5F1E8",
                                }}
                            >
                                SPACE MAP
                            </p>
                            <h2
                                style={{
                                    ...styles.sectionTitle,
                                    ...styles.spatialTitle,
                                    ...(isMobile ? styles.spatialTitleMobile : null),
                                    color: "#F5F1E8",
                                }}
                            >
                                進入不同生活場景
                            </h2>
                            <p style={styles.spatialIntroText}>
                                滑過不同節點，查看該空間的生活情境。
                            </p>
                        </div>
                    </div>

                    <div
                        style={{
                            ...styles.expandedMediaStack,
                            ...(isMobile ? styles.expandedMediaStackMobile : null),
                        }}
                    >
                        <div
                            style={{
                                ...styles.expandedSceneGrid,
                                ...(isMobile ? styles.expandedSceneGridMobile : null),
                            }}
                        >
                            {expandedSceneMaps.map((map) => (
                                <figure key={map.key} style={styles.expandedSceneCard}>
                                    <img
                                        src={`/images/${map.image}`}
                                        alt={map.alt}
                                        style={{
                                            ...styles.expandedSceneImage,
                                            ...(map.key === "furniture-scene-09"
                                                ? styles.expandedSceneImageMirrored
                                                : null),
                                        }}
                                    />
                                    {map.furnitureSpots?.map((spot, index) => (
                                        <button
                                            key={`${map.key}-${spot.name}-${index}`}
                                            type="button"
                                            style={{
                                                ...styles.sceneFurnitureHotspot,
                                                ...(isMobile ? styles.sceneFurnitureHotspotMobile : null),
                                                top: spot.top,
                                                left: spot.left,
                                            }}
                                            onMouseEnter={() => showSceneFurnitureInfo(map.key, spot)}
                                            onFocus={() => showSceneFurnitureInfo(map.key, spot)}
                                            onClick={(event) => {
                                                event.stopPropagation();
                                                showSceneFurnitureInfo(map.key, spot);
                                            }}
                                            onMouseLeave={scheduleHideSceneFurnitureInfo}
                                            onBlur={scheduleHideSceneFurnitureInfo}
                                            aria-label={`查看${spot.name}`}
                                        />
                                    ))}
                                    {activeSceneFurnitureSpot?.sceneKey === map.key && (
                                        <div
                                            style={{
                                                ...styles.sceneFurnitureInfo,
                                                ...(isMobile ? styles.sceneFurnitureInfoMobile : null),
                                                top: activeSceneFurnitureSpot.infoTop,
                                                left: activeSceneFurnitureSpot.infoLeft,
                                            }}
                                            onMouseEnter={keepSceneFurnitureInfo}
                                            onMouseLeave={scheduleHideSceneFurnitureInfo}
                                        >
                                            <img
                                                src={`/images/${activeSceneFurnitureSpot.gif}`}
                                                alt={`${activeSceneFurnitureSpot.name}示意圖`}
                                                style={styles.sceneFurnitureInfoImage}
                                            />
                                            <strong style={styles.sceneFurnitureInfoTitle}>
                                                {activeSceneFurnitureSpot.name}
                                            </strong>
                                        </div>
                                    )}
                                </figure>
                            ))}
                        </div>
                    </div>

                    {activeSpot && (
                        <div
                            style={{
                                ...styles.mapInfo,
                                ...(isMobile
                                    ? {
                                          top: activeSpot.infoTop,
                                          left: activeSpot.infoLeft,
                                      }
                                    : mapInfoPosition ?? styles.mapInfoHidden),
                                ...(isMobile ? styles.mapInfoMobile : null),
                                }}
                                onMouseEnter={keepMapInfo}
                                onMouseLeave={() => {
                                    mapInfoTriggerRef.current = null;
                                    setActiveSpot(null);
                                }}
                            >
                            <img
                                src={`/images/${activeSpot.image}`}
                                alt={activeSpot.title}
                                style={styles.mapInfoImage}
                            />

                            <div style={styles.mapInfoText}>
                                <h3>{activeSpot.title}</h3>
                                <p>{activeSpot.text}</p>

                                <button
                                    type="button"
                                    style={styles.smallButton}
                                    onMouseDown={(event) => {
                                        event.preventDefault();
                                        event.stopPropagation();
                                        goToSpacesPage();
                                    }}
                                    onClick={(event) => {
                                        event.preventDefault();
                                        event.stopPropagation();
                                    }}
                                >
                                    了解更多
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </section>

            <section
                id="location"
                className="reveal"
                style={{
                    ...styles.locationSection,
                    ...(isMobile ? styles.locationSectionMobile : null),
                }}
            >
                <div
                    style={{
                        ...styles.locationContent,
                        ...(isMobile || isTablet ? styles.locationContentStack : null),
                    }}
                >
                    <div
                        style={{
                            ...styles.locationText,
                            ...(isMobile || isTablet ? styles.locationTextReset : null),
                        }}
                    >
                        <p style={styles.kickerLight}>LOCATION</p>
                        <h2 style={styles.locationTitle}>我們在哪？</h2>
                        <p style={styles.locationDescription}>
                            查看基地位置、周邊生活機能與服務範圍。
                        </p>
                    </div>

                    <MapSection isMobile={isMobile} styles={styles} />
                    {showLegacyLocationMap && (
                    <div style={styles.locationImageWrapper}>
                        <img
                            src="/images/地圖.png"
                            alt="?箏雿蔭"
                            style={{
                                ...styles.locationImage,
                                ...(isMobile ? styles.locationImageMobile : null),
                            }}
                        />
                        {createLocationLogoMarkers().map((marker, index) => (
                            <img
                                key={marker.key}
                                className={`location-logo-marker${marker.key.startsWith("logo-12") ? " location-logo-marker-small" : ""}`}
                                src={`/images/${marker.image}`}
                                alt=""
                                aria-hidden="true"
                                onMouseEnter={() => showLocationLogoInfo(marker)}
                                onMouseLeave={scheduleHideLocationLogoInfo}
                                style={{
                                    ...styles.locationLogoMarker,
                                    left: marker.left,
                                    top: marker.top,
                                    width: locationLogoMarkerSizes[marker.key],
                                    animationDelay: `${(index % 8) * 0.18}s`,
                                    transform: "translate(-50%, -50%)",
                                }}
                            />
                        ))}
                        {activeLocationLogo && (
                            <div
                                style={{
                                    ...styles.locationLogoInfo,
                                    left: activeLocationLogo.left,
                                    top: activeLocationLogo.top,
                                }}
                                onMouseEnter={keepLocationLogoInfo}
                                onMouseLeave={scheduleHideLocationLogoInfo}
                            >
                                <p style={styles.locationLogoAddress}>
                                    {locationLogoAddresses[activeLocationLogo.key]}
                                </p>
                                <button
                                    type="button"
                                    style={styles.locationLogoButton}
                                    onMouseDown={(event) => {
                                        event.preventDefault();
                                        event.stopPropagation();
                                        goToProductsPage();
                                    }}
                                    onClick={(event) => {
                                        event.preventDefault();
                                        event.stopPropagation();
                                    }}
                                >
                                    ?亥岷蝛箸
                                </button>
                            </div>
                        )}
                    </div>
                    )}
                </div>
            </section>
            <footer
                className="reveal"
                style={{
                    ...styles.footer,
                    ...(isMobile ? styles.footerMobile : null),
                }}
            >
                <div
                    style={{
                        ...styles.footerGrid,
                        ...(isTablet ? styles.gridTwoColumns : null),
                        ...(isMobile ? styles.gridOneColumn : null),
                    }}
                >

                    <div>
                        <h4 style={styles.footerTitle}>關於我們</h4>

                        <p style={styles.footerLink}>品牌理念</p>
                        <p style={styles.footerLink}>空間設計</p>
                        <p style={styles.footerLink}>照護服務</p>
                        <p style={styles.footerLink}>基地位置</p>
                    </div>

                    <div>
                        <h4 style={styles.footerTitle}>生活模式</h4>

                        <p style={styles.footerLink}>共居生活</p>
                        <p style={styles.footerLink}>支持服務</p>
                        <p style={styles.footerLink}>短期照護</p>
                        <p style={styles.footerLink}>共享廚房</p>
                    </div>

                    <div>
                        <h4 style={styles.footerTitle}>聯絡資訊</h4>

                        <p style={styles.footerLink}>台南市中西區</p>
                        <p style={styles.footerLink}>contact@email.com</p>
                        <p style={styles.footerLink}>Instagram</p>
                        <p style={styles.footerLink}>Facebook</p>
                    </div>

                </div>

                <div style={styles.footerBottom}>
                    A PART, NOT APART 穢 2026
                </div>
            </footer>
        </main>
    );
}

const styles = {
    page: {
        minHeight: "100svh",
        width: "100%",
        overflowX: "hidden",
        margin: 0,
        paddingTop: "72px",
        background: "#F9DFB8",
        color: "#1f1f1f",
        fontFamily: "system-ui, 'Segoe UI', sans-serif",
    },
    pageMobile: {
        paddingTop: "118px",
    },
    pageTransition: {
        position: "fixed",
        inset: 0,
        background: "#2E4365",
        zIndex: 9999,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transition: "transform 0.65s cubic-bezier(0.77, 0, 0.175, 1)",
        transform: "translateX(100%)",
    },

    transitionText: {
        color: "#F5F1E8",
        fontSize: "18px",
        letterSpacing: "0.22em",
        fontWeight: 800,
    },

    header: {
        height: "72px",
        padding: "0 56px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        borderBottom: "1px solid rgba(255,255,255,0.15)",
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        width: "100%",
        background: "rgba(255,255,255,0.94)",
        backdropFilter: "blur(12px)",
        zIndex: 999,
    },
    headerTablet: {
        padding: "0 28px",
    },
    headerMobile: {
        minHeight: "118px",
        height: "auto",
        padding: "18px 20px",
        flexDirection: "column",
        alignItems: "flex-start",
        justifyContent: "center",
        gap: "14px",
    },

    logo: {
        fontSize: "15px",
        letterSpacing: "0.16em",
        fontWeight: 800,
    },

    nav: {
        display: "flex",
        gap: "32px",
        fontSize: "15px",
    },
    navTablet: {
        gap: "18px",
        fontSize: "14px",
        flexWrap: "wrap",
        justifyContent: "flex-end",
    },
    navMobile: {
        width: "100%",
        gap: "8px 16px",
        fontSize: "14px",
        flexWrap: "wrap",
        justifyContent: "flex-start",
    },

    link: {
        color: "#1f1f1f",
        textDecoration: "none",
    },

    hero: {
        position: "relative",
        width: "100%",
        height: "calc(100svh - 72px)",
        minHeight: "620px",
        overflow: "hidden",
        background: "#111",
    },
    heroMobile: {
        height: "calc(100svh - 118px)",
        minHeight: "520px",
    },

    heroMedia: {
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        objectFit: "cover",
        objectPosition: "center 60%",
    },

    heroOverlay: {
        position: "absolute",
        inset: 0,
        zIndex: 1,
        pointerEvents: "none",
        background: "rgba(0, 0, 0, 0.22)",
        WebkitMaskImage: "radial-gradient(circle, transparent 1px, #000 1.2px)",
        WebkitMaskSize: "4px 4px",
        maskImage: "radial-gradient(circle, transparent 1px, #000 1.2px)",
        maskSize: "4px 4px",
    },

    heroContent: {
        position: "absolute",
        left: "56px",
        bottom: "72px",
        maxWidth: "calc(100% - 112px)",
        color: "#fff",
        zIndex: 2,
    },
    heroContentMobile: {
        left: "20px",
        right: "20px",
        bottom: "42px",
        maxWidth: "none",
    },

    kicker: {
        fontSize: "13px",
        letterSpacing: "0.22em",
        textTransform: "uppercase",
        color: "#8A3B08",
        marginBottom: "14px",
    },

    kickerLight: {
        fontSize: "13px",
        letterSpacing: "0.22em",
        textTransform: "uppercase",
        color: "#F3D58D",
        marginBottom: "14px",
    },

    heroKicker: {
        color: "#ffffff",
    },

    heroTitle: {
        fontSize: "clamp(36px, 6vw, 62px)",
        fontWeight: 700,
        lineHeight: "1.05",
        letterSpacing: "0",
        color: "#F5F1E8",
        maxWidth: "1200px",
        marginTop: "24px",
        whiteSpace: "nowrap",
    },
    heroTitleMobile: {
        fontSize: "clamp(30px, 10vw, 42px)",
        whiteSpace: "normal",
    },

    heroIntro: {
        marginTop: "28px",
        fontSize: "18px",
        lineHeight: "1.7",
        maxWidth: "720px",
    },

    situationSection: {
        padding: "110px 0 120px",
        backgroundImage: "url('/images/底圖3.png')",
        backgroundSize: "cover",
        backgroundPosition: "center bottom",
        backgroundRepeat: "no-repeat",
    },
    sectionMobile: {
        padding: "72px 20px",
    },

    sectionHeader: {
        maxWidth: "900px",
        marginBottom: "48px",
    },

    sectionTitle: {
        ffontSize: "clamp(40px, 5vw, 72px)",
    lineHeight: "1.1",
    letterSpacing: "0",
    margin: 0,
    color: "#8A3B08",
    },

    situationPoster: {
        position: "relative",
        width: "min(76vw, 1200px)",
        aspectRatio: "4 / 3",
        margin: "0 auto",
        overflow: "visible",
        background: "transparent",
        border: "none",
    },
    roleStage: {
        width: "min(72vw, 1240px)",
        margin: "0 auto",
        minHeight: "640px",
        display: "flex",
        flexDirection: "column",
    },
    roleStageMobile: {
        width: "100%",
        minHeight: "auto",
    },
    roleIntro: {
        maxWidth: "760px",
        marginBottom: "38px",
    },
    roleTitle: {
        color: "#8A3B08",
        fontSize: "clamp(28px, 3.1vw, 52px)",
        lineHeight: "1.08",
        letterSpacing: "0",
        margin: 0,
        whiteSpace: "nowrap",
        wordBreak: "keep-all",
        overflowWrap: "normal",
    },
    roleIntroText: {
        marginTop: "16px",
        fontSize: "16px",
        lineHeight: "1.7",
        color: "#1f1f1f",
        maxWidth: "620px",
    },
    roleChoiceGrid: {
        display: "grid",
        gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
        gap: "5vw",
        alignItems: "end",
        justifyContent: "center",
        padding: "0 72px",
    },
    roleChoiceGridMobile: {
        gridTemplateColumns: "1fr",
        gap: "28px",
        padding: 0,
    },
    roleChoiceCard: {
        position: "relative",
        height: "min(42vw, 480px)",
        minHeight: "340px",
        overflow: "hidden",
        border: "none",
        borderRadius: "76px",
        padding: 0,
        background: "transparent",
        cursor: "pointer",
    },
    roleChoiceCardMobile: {
        height: "420px",
        minHeight: "auto",
        borderRadius: "42px",
    },
    roleImage: {
        width: "100%",
        height: "100%",
        objectFit: "cover",
        display: "block",
    },
    roleImageVeil: {
        position: "absolute",
        inset: 0,
        background: "rgba(255,255,255,0.48)",
    },
    roleChoiceFrame: {
        position: "absolute",
        inset: 0,
        zIndex: 1,
        border: "2px solid #813B21",
        borderRadius: "inherit",
        pointerEvents: "none",
    },
    roleChoiceLabel: {
        position: "absolute",
        left: "50%",
        top: "50%",
        transform: "translate(-50%, -50%)",
        zIndex: 2,
        width: "100%",
        padding: "0 24px",
        color: "#fff",
        fontSize: "clamp(28px, 3.1vw, 52px)",
        lineHeight: "1",
        letterSpacing: "0.06em",
        textAlign: "center",
        textShadow: "0 0 2px #1f1f1f, 1px 1px 0 #1f1f1f, -1px -1px 0 #1f1f1f",
    },
    roleDetailLayout: {
        display: "grid",
        gridTemplateColumns: "minmax(0, 660px) 190px",
        gap: "44px",
        alignItems: "stretch",
        justifyContent: "center",
        width: "min(100%, 980px)",
        margin: "0 auto",
        padding: "0 48px",
    },
    roleDetailLayoutReverse: {
        gridTemplateColumns: "190px minmax(0, 660px)",
    },
    roleDetailLayoutMobile: {
        gridTemplateColumns: "1fr",
        gap: "28px",
        padding: 0,
    },
    roleDetailPanel: {
        position: "relative",
        minHeight: "460px",
        borderRadius: "64px",
        overflow: "hidden",
        background: "#484440",
        color: "#fff",
        padding: "56px min(6vw, 88px)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
    },
    roleDetailBackground: {
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        objectFit: "cover",
    },
    roleDetailOverlay: {
        position: "absolute",
        inset: 0,
        background: "rgba(72,68,64,0.84)",
        zIndex: 1,
    },
    roleDetailContent: {
        position: "relative",
        zIndex: 2,
    },
    roleDetailPanelMobile: {
        minHeight: "auto",
        borderRadius: "42px",
        padding: "42px 24px",
    },
    roleDetailHeading: {
        color: "#fff",
        fontSize: "clamp(24px, 2.2vw, 36px)",
        lineHeight: "1.2",
        textAlign: "center",
        marginBottom: "22px",
    },
    roleDetailSummary: {
        color: "#fff",
        fontSize: "17px",
        lineHeight: "1.65",
        textAlign: "center",
        maxWidth: "620px",
        margin: "0 auto 24px",
    },
    rolePointList: {
        display: "grid",
        gap: "22px",
        maxWidth: "640px",
        margin: "0 auto",
        width: "100%",
    },
    rolePoint: {
        color: "#fff",
        fontSize: "17px",
        lineHeight: "1.6",
        textAlign: "center",
        paddingTop: "20px",
        borderTop: "2px solid rgba(255,255,255,0.82)",
    },
    roleSideCard: {
        minHeight: "460px",
        overflow: "hidden",
        border: "3px solid rgba(255,255,255,0.9)",
        borderRadius: "64px",
        padding: 0,
        background: "transparent",
        opacity: 0.72,
        cursor: "pointer",
    },
    roleSideCardMobile: {
        minHeight: "280px",
        borderRadius: "42px",
        order: 2,
    },
    gridTwoColumns: {
        gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
    },
    gridOneColumn: {
        gridTemplateColumns: "1fr",
    },

    situationCard: {
        position: "absolute",
        minHeight: "280px",
        padding: "34px",
        border: "3px solid #1f1f1f",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        color: "#1f1f1f",
        zIndex: 5,
    },
    situationBubbleLarge: {
        left: "8%",
        bottom: "15%",
        width: "44%",
        minHeight: "32%",
        background: "#F36D0A",
        borderRadius: "34% 46% 32% 40% / 28% 32% 44% 38%",
        "--pop-transform": "rotate(-2deg)",
        zIndex: 5,
    },
    situationBubbleSmall: {
        right: "16%",
        top: "36%",
        width: "33%",
        minHeight: "23%",
        background: "#F3C037",
        borderRadius: "48% 34% 42% 32% / 36% 48% 30% 44%",
        "--pop-transform": "rotate(2deg)",
        zIndex: 6,
    },
    situationBubbleTall: {
        right: "7%",
        bottom: "10%",
        width: "36%",
        minHeight: "31%",
        background: "#C9B7F2",
        borderRadius: "34% 40% 22% 50% / 28% 34% 48% 40%",
        "--pop-transform": "rotate(1.5deg)",
        zIndex: 7,
    },
    situationPosterMobile: {
        width: "min(100%, 620px)",
        aspectRatio: "auto",
        minHeight: "auto",
        padding: "18px",
        display: "flex",
        flexDirection: "column",
        gap: "18px",
        overflow: "visible",
    },
    situationMainBubble: {
        position: "absolute",
        top: "8.5%",
        left: "50%",
        width: "63%",
        minHeight: "27%",
        padding: "clamp(32px, 4vw, 58px) clamp(38px, 5vw, 72px)",
        background: "#FFF8EC",
        border: "3px solid #1f1f1f",
        borderRadius: "45% 36% 40% 34% / 34% 42% 35% 43%",
        zIndex: 4,
    },
    situationMainBubbleMobile: {
        position: "relative",
        top: "auto",
        left: "auto",
        width: "100%",
        minHeight: "auto",
        padding: "34px 28px",
        borderRadius: "36px",
        "--pop-transform": "none",
    },
    situationEyebrow: {
        color: "#8A3B08",
        fontSize: "13px",
        letterSpacing: "0.18em",
        fontWeight: 800,
        marginBottom: "18px",
    },
    situationPosterTitle: {
        color: "#4A1119",
        fontSize: "clamp(34px, 5vw, 58px)",
        lineHeight: "1.08",
        letterSpacing: "0",
        margin: 0,
    },
    situationPosterIntro: {
        marginTop: "18px",
        maxWidth: "520px",
        fontSize: "17px",
        lineHeight: "1.75",
        color: "#4A1119",
    },
    situationDarkShape: {
        position: "absolute",
        top: "23%",
        left: "8%",
        width: "15%",
        height: "26%",
        background: "#243B35",
        border: "3px solid #1f1f1f",
        borderRadius: "46% 35% 42% 38% / 28% 30% 50% 54%",
        zIndex: 3,
    },
    situationDarkShapeMobile: {
        position: "relative",
        top: "auto",
        left: "auto",
        width: "120px",
        height: "140px",
        alignSelf: "flex-start",
    },
    situationCardMobile: {
        position: "relative",
        left: "auto",
        right: "auto",
        top: "auto",
        bottom: "auto",
        width: "100%",
        minHeight: "250px",
        borderRadius: "32px",
        "--pop-transform": "none",
    },
    situationCardTop: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "16px",
        marginBottom: "28px",
    },
    situationLabel: {
        fontSize: "12px",
        fontWeight: 800,
        letterSpacing: "0.18em",
    },
    situationCardTitle: {
        fontSize: "clamp(24px, 2.3vw, 34px)",
        lineHeight: "1.15",
        marginBottom: "20px",
        color: "#1f1f1f",
    },
    situationCardText: {
        fontSize: "17px",
        lineHeight: "1.75",
        maxWidth: "30em",
    },
    situationTail: {
        position: "absolute",
        width: 0,
        height: 0,
        zIndex: 0,
    },
    situationTailLeft: {
        left: "32px",
        bottom: "-34px",
        borderTop: "48px solid #F36D0A",
        borderRight: "34px solid transparent",
        transform: "rotate(10deg)",
    },
    situationTailTop: {
        left: "50px",
        top: "-34px",
        borderBottom: "48px solid #F3C037",
        borderLeft: "34px solid transparent",
        transform: "rotate(-12deg)",
    },
    situationTailBottom: {
        right: "60px",
        bottom: "-58px",
        borderTop: "78px solid #C9B7F2",
        borderLeft: "42px solid transparent",
        transform: "rotate(-14deg)",
    },

    number: {
        fontSize: "18px",
        fontWeight: 700,
    },

    aboutSection: {
        position: "relative",
        display: "grid",
        "--about-split-left": "45.35%",
        gridTemplateColumns: "var(--about-split-left) minmax(0, 1fr)",
        minHeight: "620px",
        backgroundColor: "#F3D58D",
        backgroundImage: "url('/images/底圖17.png')",
        backgroundSize: "cover",
        backgroundPosition: "40% 40%",
        backgroundRepeat: "no-repeat",
        overflow: "hidden",
    },
    fullImageSection: {
        position: "relative",
        padding: 0,
        background: "#F9DFB8",
        width: "100%",
        overflow: "hidden",
    },
    fullImageSectionMobile: {
        padding: 0,
    },
    fullImage: {
        width: "100%",
        height: "auto",
        display: "block",
        objectFit: "contain",
    },
    fullImagePathText: {
        position: "absolute",
        top: "13%",
        left: "28%",
        width: "66%",
        height: "24%",
        zIndex: 2,
        pointerEvents: "none",
        overflow: "visible",
        transform: "rotate(10deg)",
        transformOrigin: "50% 50%",
    },
    fullImagePathTextMobile: {
        top: "13.5%",
        left: "21%",
        width: "76%",
        height: "22%",
    },
    fullImagePathTextContent: {
        color: "#853C21",
        fill: "#853C21",
        fontSize: "48px",
        fontWeight: 700,
        letterSpacing: "0",
    },
    aboutSectionStack: {
        gridTemplateColumns: "1fr",
    },

    aboutVisual: {
        minHeight: "620px",
        overflow: "hidden",
        background: "#8A3B08",
        zIndex: 0,
    },
    aboutVisualMobile: {
        minHeight: "320px",
        height: "42svh",
    },

    aboutImage: {
        width: "100%",
        height: "100%",
        objectFit: "cover",
        objectPosition: "55% center",
        display: "block",
    },

    aboutText: {
        padding: "60px 50px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        fontSize: "20px",
        lineHeight: "1.8",
        zIndex: 0,
    },
    aboutTextMobile: {
        padding: "56px 20px",
        fontSize: "17px",
    },

    aboutDescription: {
        marginTop: "40px",
    marginLeft: "0px",
    maxWidth: "550px",
    fontSize: "16px",
    lineHeight: "1.7",
    wordBreak: "normal",
    overflowWrap: "break-word",
    },

    aboutOverlay: {
        position: "absolute",
        inset: 0,
        zIndex: 1,
        display: "grid",
        gridTemplateColumns: "var(--about-split-left) minmax(0, 1fr)",
        pointerEvents: "none",
    },
    aboutOverlayStack: {
        gridTemplateColumns: "1fr",
    },
    aboutOverlayImage: {
        position: "absolute",
        left: "50%",
        top: "50%",
        width: "100%",
        height: "100%",
        objectFit: "contain",
        objectPosition: "var(--about-overlay-x, center) var(--about-overlay-y, center)",
        "--about-overlay-x": "center",
        "--about-overlay-y": "center",
        transform: "translate(-50%, -50%)",
        display: "block",
        zIndex: 0,
        pointerEvents: "none",
    },
    aboutDecoration19: {
        position: "absolute",
        left: "73%",
        top: "38%",
        width: "450px",
        height: "auto",
        zIndex: 2,
        pointerEvents: "none",
        userSelect: "none",
    },
    aboutDecoration23: {
        position: "absolute",
        right: "75%",
        bottom: "-8%",
        width: "300px",
        height: "auto",
        zIndex: 2,
        pointerEvents: "none",
        userSelect: "none",
    },
    aboutOverlayText: {
        position: "relative",
        zIndex: 1,
        gridColumn: "2",
        padding: "40px 1px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        fontSize: "20px",
        lineHeight: "1.8",
        transform: "translateY(-12px)",
        pointerEvents: "auto",
    },
    aboutOverlayTextMobile: {
        gridColumn: "1",
        padding: "56px 20px",
        fontSize: "17px",
    },

    outlineButton: {
        marginTop: "36px",
        width: "160px",
        height: "52px",
        border: "2px solid #1f1f1f",
        background: "transparent",
        fontSize: "16px",
        fontWeight: 700,
        cursor: "pointer",
        alignSelf: "flex-start",
    },
    outlineButtonLink: {
        marginTop: "36px",
        width: "180px",
        height: "52px",
        border: "2px solid #1f1f1f",
        background: "transparent",
        fontSize: "16px",
        cursor: "pointer",
        color: "#1f1f1f",
        textDecoration: "none",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
    },

    overviewSection: {
        position: "relative",
        padding: "300px 80px",
        color: "#fff",
        minHeight: "520px",
        borderBottomLeftRadius: "96px",
        borderBottomRightRadius: "96px",
        overflow: "hidden",
    },
    overviewSectionMobile: {
        padding: "120px 20px",
        minHeight: "420px",
    },
    overviewVideo: {
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        objectFit: "cover",
        objectPosition: "45% center",
        zIndex: 0,
    },
    overviewOverlay: {
        position: "absolute",
        inset: 0,
        background:
            "linear-gradient(rgba(46, 67, 101, 0.82), rgba(46, 67, 101, 0.42))",
        zIndex: 1,
    },
    overviewContent: {
        position: "relative",
        zIndex: 2,
    },

    darkTitle: {
        fontSize: "clamp(32px, 4.6vw, 64px)",
        lineHeight: "1",
        margin: 0,
        color: "#fff",
    },

    darkText: {
        marginTop: "32px",
        fontSize: "22px",
        color: "#EBDDC5",
    },

    spatialSection: {
        position: "relative",
        padding: "0",
        background: "#F9DFB8",
    },
    mapAreaFull: {
        position: "relative",
        width: "100%",
        minHeight: "calc(100svh - 72px)",
        padding: "72px 56px 48px",
        overflow: "visible",
        backgroundColor: "#F9DFB8",
        backgroundImage: "url('/images/底圖14-10-10.png')",
        backgroundSize: "cover",
        backgroundPosition: "center bottom",
        backgroundRepeat: "no-repeat",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "22px",
    },
    mapAreaFullMobile: {
        minHeight: "auto",
        padding: "120px 20px 32px",
    },
    expandedSpaceArea: {
        position: "relative",
        width: "100%",
        padding: "92px 5vw 96px",
        overflow: "hidden",
        background:
            "linear-gradient(to bottom, #F9DFB8 0 118px, #2E4365 118px 690px, #F9DFB8 690px 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "34px",
    },
    expandedSpaceAreaMobile: {
        padding: "72px 20px 64px",
        gap: "28px",
    },
    expandedPlanRowMobile: {
        width: "100%",
        minHeight: "auto",
    },
    expandedSpaceHeader: {
        alignSelf: "stretch",
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr) minmax(320px, 520px)",
        gap: "32px",
        alignItems: "end",
        color: "#1f1f1f",
    },
    expandedSpaceHeaderMobile: {
        gridTemplateColumns: "1fr",
        gap: "14px",
    },
    expandedSpaceKicker: {
        gridColumn: "1 / -1",
        color: "#8A3B08",
        fontSize: "13px",
        fontWeight: 800,
        letterSpacing: "0.22em",
        margin: 0,
    },
    expandedSpaceTitle: {
        color: "#1f1f1f",
        fontSize: "clamp(34px, 5vw, 64px)",
        lineHeight: 1.04,
        margin: 0,
    },
    expandedSpaceIntro: {
        color: "#4E4742",
        fontSize: "17px",
        lineHeight: 1.7,
        margin: 0,
    },
    expandedPlanRow: {
        position: "relative",
        width: "min(76vw, 980px)",
        minHeight: "auto",
        display: "block",
    },
    expandedPlanTitleBox: {
        position: "absolute",
        top: "-78px",
        right: "calc((min(76vw, 980px) - 100vw) / 2)",
        transform: "none",
        width: "min(610px, 56vw)",
        zIndex: 2,
        boxShadow: "0 18px 34px rgba(31,31,31,0.12)",
    },
    expandedPlanTitleBoxMobile: {
        position: "relative",
        top: "auto",
        left: "auto",
        right: "auto",
        width: "100%",
        marginBottom: "22px",
        transform: "none",
    },
    expandedPlanFrame: {
        position: "relative",
        width: "100%",
        aspectRatio: "11214 / 4267",
        borderRadius: "58px",
        overflow: "hidden",
        background: "#F5F1E8",
        marginTop: "78px",
    },
    expandedPlanFrameMobile: {
        width: "100%",
        borderRadius: "28px",
        marginTop: "0",
    },
    expandedPlanImage: {
        width: "100%",
        height: "100%",
        objectFit: "cover",
        display: "block",
    },
    expandedMediaStack: {
        width: "min(76vw, 980px)",
        display: "flex",
        flexDirection: "column",
        gap: "34px",
        marginTop: "0",
    },
    expandedMediaStackMobile: {
        width: "100%",
        gap: "24px",
        marginTop: "0",
    },
    expandedMapFrame: {
        position: "relative",
        width: "100%",
        aspectRatio: "2394 / 901",
        borderRadius: "44px",
        overflow: "hidden",
        background: "#F5F1E8",
        boxShadow: "0 24px 56px rgba(31,31,31,0.08)",
    },
    expandedMapFrameMobile: {
        width: "100%",
        aspectRatio: "4 / 3",
        borderRadius: "28px",
    },
    expandedMapImage: {
        width: "100%",
        height: "100%",
        objectFit: "cover",
        display: "block",
    },
    expandedSceneGrid: {
        width: "100%",
        display: "grid",
        gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
        gap: "34px",
        margin: "0 auto",
    },
    expandedSceneGridMobile: {
        width: "100%",
        gridTemplateColumns: "1fr",
        gap: "22px",
    },
    expandedSceneCard: {
        position: "relative",
        margin: 0,
        aspectRatio: "16 / 11",
        borderRadius: "44px",
        overflow: "hidden",
        background: "#F5F1E8",
    },
    expandedSceneImage: {
        width: "100%",
        height: "100%",
        objectFit: "cover",
        display: "block",
    },
    expandedSceneImageMirrored: {
        transform: "scaleX(-1)",
    },
    sceneFurnitureHotspot: {
        position: "absolute",
        zIndex: 4,
        width: "34px",
        height: "34px",
        borderRadius: "50%",
        border: "8px solid rgba(255,255,255,0.72)",
        background: "#813B21",
        boxShadow: "0 0 0 1px rgba(255,255,255,0.22), 0 8px 18px rgba(0,0,0,0.14)",
        cursor: "pointer",
        transform: "translate(-50%, -50%)",
        transition: "background 180ms ease, border-color 180ms ease, box-shadow 180ms ease, transform 180ms ease",
        animation: "map-hotspot-pulse 1.8s ease-out infinite",
    },
    sceneFurnitureHotspotMobile: {
        width: "28px",
        height: "28px",
        borderWidth: "7px",
    },
    sceneFurnitureInfo: {
        position: "absolute",
        zIndex: 8,
        width: "280px",
        background: "rgba(237, 208, 139, 0.95)",
        border: "2px solid #1f1f1f",
        transform: "translate(-50%, -50%)",
        pointerEvents: "auto",
    },
    sceneFurnitureInfoMobile: {
        width: "min(88vw, 300px)",
        maxHeight: "70svh",
        overflowY: "auto",
    },
    sceneFurnitureInfoImage: {
        width: "150px",
        height: "150px",
        objectFit: "cover",
        display: "block",
        margin: "18px auto 0 auto",
    },
    sceneFurnitureInfoTitle: {
        display: "block",
        padding: "14px 18px 18px",
        color: "#1f1f1f",
        fontSize: "16px",
        lineHeight: 1.4,
        textAlign: "left",
    },
    mapCornerImage: {
        position: "absolute",
        left: "12px",
        bottom: "-110px",
        width: "420px",
        height: "auto",
        zIndex: 3,
        pointerEvents: "none",
        userSelect: "none",
    },
    mapCornerImageMobile: {
        left: "8px",
        bottom: "72px",
        width: "46vw",
        maxWidth: "220px",
    },

    mapCanvas: {
        position: "relative",
        width: "100%",
        aspectRatio: "11214 / 4267",
        border: "none",
        overflow: "visible",
        background: "transparent",
    },
    mapCanvasMobile: {
        width: "100%",
    },

    mapImageFull: {
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        objectFit: "cover",
        display: "block",
    },
    mapSlideViewport: {
        position: "absolute",
        inset: 0,
        overflow: "visible",
        background: "transparent",
        "--map-card-gap": "4.5%",
    },
    mapSlideViewportMobile: {
        "--map-card-gap": "5%",
    },
    mapCarouselTrack: {
        height: "100%",
        display: "flex",
        alignItems: "center",
        gap: "var(--map-card-gap)",
        transition: "transform 460ms cubic-bezier(0.22, 0.72, 0.24, 1)",
        willChange: "transform",
    },
    mapCarouselCard: {
        position: "relative",
        flex: "0 0 auto",
        height: "82%",
        width: "auto",
        borderRadius: "28px",
        overflow: "hidden",
        background: "rgba(255, 255, 255, 0.24)",
        boxShadow: "0 16px 34px rgba(63, 34, 15, 0.12)",
        opacity: 0.38,
        transform: "scale(0.94)",
        transition: "opacity 280ms ease, transform 280ms ease, box-shadow 280ms ease",
        cursor: "pointer",
    },
    mapCarouselCardActive: {
        opacity: 1,
        transform: "scale(1)",
        boxShadow: "0 18px 42px rgba(63, 34, 15, 0.2)",
    },
    mapCarouselImage: {
        display: "block",
        width: "auto",
        height: "100%",
        maxWidth: "none",
        objectFit: "contain",
    },
    mapSlideLayer: {
        position: "absolute",
        inset: 0,
    },
    mapImageLoading: {
        visibility: "hidden",
    },
    mapSwitcher: {
        position: "relative",
        zIndex: 6,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "18px",
        width: "100%",
    },
    mapSwitcherMobile: {
        gap: "14px",
    },
    mapSwitchProgress: {
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "7px",
        minWidth: "92px",
    },
    mapSwitchDot: {
        width: "7px",
        height: "7px",
        padding: 0,
        border: "none",
        borderRadius: "50%",
        background: "rgba(129, 59, 33, 0.28)",
        cursor: "pointer",
        transition: "width 180ms ease, background 180ms ease",
    },
    mapSwitchDotActive: {
        width: "28px",
        borderRadius: "999px",
        background: "#813B21",
    },

    spatialTextOverlay: {
        position: "absolute",
        right: "-12px",
        top: "16%",
        transform: "translateY(-50%)",
        width: "min(680px, calc(100% - 144px))",
        zIndex: 5,
        padding: "32px",
        background: "rgba(133, 60, 33, 1)",
        backdropFilter: "blur(6px)",
        border: "2px solid #8A3B08",
    },
    spatialTitle: {
        whiteSpace: "nowrap",
        wordBreak: "keep-all",
        overflowWrap: "normal",
        fontSize: "clamp(28px, 3.1vw, 52px)",
        lineHeight: "1.08",
    },
    spatialTextOverlayMobile: {
        top: "24px",
        left: "20px",
        right: "20px",
        width: "auto",
        transform: "none",
        padding: "20px",
    },
    spatialTitleMobile: {
        fontSize: "clamp(28px, 8vw, 40px)",
    },
    spatialIntroText: {
        marginTop: "16px",
        color: "rgba(255,255,255,0.82)",
        fontSize: "16px",
        lineHeight: "1.7",
    },

    lineDecor: {
        position: "absolute",
        top: "80px",
        left: "56px",
        right: "56px",
        height: "2px",
        background: "#8A3B08",
    },

    spatialImage: {
        minHeight: "520px",
        border: "2px solid #8A3B08",
        background:
            "linear-gradient(135deg, rgba(138,59,8,0.08), rgba(229,157,44,0.18))",
        display: "grid",
        placeItems: "center",
        fontSize: "22px",
    },

    mapArea: {
        position: "relative",

        width: "100%",
        height: "760px",

        border: "2px solid #8A3B08",

        overflow: "hidden",

        background: "#F9DFB8",
    },

    mapImage: {
        width: "100%",
        height: "100%",

        objectFit: "cover",

        display: "block",
    },

    mapButton: {
        position: "absolute",
        transform: "translate(-50%, -50%)",
        width: "34px",
        height: "34px",
        borderRadius: "50%",
        border: "8px solid rgba(255,255,255,0.72)",
        background: "#813B21",
        boxShadow: "0 0 0 1px rgba(255,255,255,0.22), 0 8px 18px rgba(0,0,0,0.14)",
        cursor: "pointer",
        zIndex: 3,
        transition: "background 180ms ease, border-color 180ms ease, box-shadow 180ms ease, transform 180ms ease",
        animation: "map-hotspot-pulse 1.8s ease-out infinite",
    },
    mapButtonMobile: {
        width: "28px",
        height: "28px",
        borderWidth: "7px",
    },


    mapInfo: {
        position: "fixed",
        width: "280px",
        background: "rgba(237, 208, 139, 0.95)",
        border: "2px solid #1f1f1f",
        zIndex: 50,
        transform: "none",
        pointerEvents: "auto",
    },
    mapInfoHidden: {
        visibility: "hidden",
        pointerEvents: "none",
    },
    mapInfoMobile: {
        position: "fixed",
        top: "auto",
        left: "50%",
        right: "auto",
        bottom: "18px",
        width: "min(88vw, 300px)",
        maxHeight: "70svh",
        overflowY: "auto",
        transform: "translateX(-50%)",
    },

    mapInfoImage: {
        width: "150px",
        height: "150px",
        objectFit: "cover",
        display: "block",
        margin: "18px auto 0 auto",
    },

    mapInfoText: {
        padding: "14px 18px 18px",
        fontSize: "14px",
        lineHeight: "1.6",
    },
    smallButton: {
        marginTop: "14px",
        padding: "8px 14px",
        border: "2px solid #1f1f1f",
        background: "transparent",
        color: "#1f1f1f",
        fontSize: "13px",
        fontWeight: 700,
        cursor: "pointer",
    },

    spatialText: {
        alignSelf: "center",
        fontSize: "21px",
        lineHeight: "3",
    },

    galleryIntroSection: {
        position: "relative",
        padding: 0,
        backgroundColor: "#F9DFB8",
        textAlign: "center",
        display: "block",
        width: "100%",
        overflow: "hidden",
    },
    galleryIntroSectionMobile: {
        padding: 0,
    },
    galleryIntro: {
        position: "absolute",
        top: "210px",
        left: "50%",
        transform: "translateX(-50%)",
        zIndex: 1,
        width: "min(calc(100% - 112px), 980px)",
        maxWidth: "980px",
    },
    galleryIntroMobile: {
        top: "164px",
        width: "calc(100% - 40px)",
    },
    galleryIntroBackground: {
        width: "100%",
        height: "auto",
        display: "block",
    },
    galleryIntroTitle: {
        color: "#8A3B08",
        fontSize: "clamp(28px, 3.1vw, 52px)",
        lineHeight: "1.08",
        letterSpacing: "0",
        margin: 0,
        whiteSpace: "nowrap",
        wordBreak: "keep-all",
        overflowWrap: "normal",
        textAlign: "center",
    },
    galleryIntroText: {
        marginTop: "16px",
        marginLeft: "auto",
        marginRight: "auto",
        fontSize: "16px",
        lineHeight: "1.7",
        color: "#1f1f1f",
        maxWidth: "900px",
        textAlign: "center",
    },

    roomGallerySection: {
        padding: "64px 0 40px",
        background: "#F9DFB8",
        overflow: "hidden",
    },
    roomGallerySectionMobile: {
        padding: "44px 0 32px",
    },
    roomGalleryTrack: {
        display: "flex",
        gap: "30px",
        overflowX: "auto",
        overflowY: "hidden",
        padding: "32px 62px 30px",
        scrollSnapType: "x mandatory",
        scrollPaddingInline: "62px",
        WebkitOverflowScrolling: "touch",
        scrollbarWidth: "none",
        alignItems: "center",
    },
    roomGalleryItem: {
        position: "relative",
        flex: "0 0 clamp(240px, 25vw, 470px)",
        aspectRatio: "4 / 3",
        margin: 0,
        overflow: "hidden",
        borderRadius: "32px",
        background: "#856B64",
        scrollSnapAlign: "start",
        transition: "transform 280ms ease, opacity 280ms ease, filter 280ms ease",
    },
    roomGalleryItemActive: {
        transform: "scale(1.08)",
        opacity: 1,
        filter: "none",
        zIndex: 2,
    },
    roomGalleryItemInactive: {
        transform: "scale(0.92)",
        opacity: 1,
        filter: "saturate(0.78)",
        zIndex: 1,
    },
    roomGalleryItemFirst: {
        transformOrigin: "left center",
    },
    roomGalleryItemLast: {
        transformOrigin: "right center",
    },
    roomGalleryItemMobile: {
        flexBasis: "80vw",
        borderRadius: "42px",
    },
    roomGalleryImage: {
        width: "100%",
        height: "100%",
        objectFit: "cover",
        display: "block",
    },
    roomGalleryInactiveVeil: {
        position: "absolute",
        inset: 0,
        zIndex: 1,
        background: "rgba(249, 223, 184, 0.58)",
        pointerEvents: "none",
    },
    roomGalleryInactiveVeilHidden: {
        opacity: 0,
    },
    roomGalleryActivityLabel: {
        position: "absolute",
        left: "50%",
        top: "50%",
        transform: "translate(-50%, -50%)",
        zIndex: 2,
        maxWidth: "calc(100% - 32px)",
        padding: "7px 12px",
        borderRadius: "999px",
        background: "rgba(255, 255, 255, 0.96)",
        color: "#6F2F18",
        fontSize: "14px",
        fontWeight: 800,
        lineHeight: 1.2,
        whiteSpace: "nowrap",
        pointerEvents: "none",
        boxShadow: "0 10px 22px rgba(31,31,31,0.18)",
    },
    roomGalleryActivityLabelHidden: {
        opacity: 0,
    },
    roomGalleryControls: {
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "18px",
        paddingTop: "8px",
    },
    roomGalleryButton: {
        width: "28px",
        height: "28px",
        borderRadius: "50%",
        border: "none",
        background: "#813B21",
        color: "#F9DFB8",
        display: "grid",
        placeItems: "center",
        fontSize: "20px",
        lineHeight: 1,
        cursor: "pointer",
        fontWeight: 700,
    },
    roomGalleryButtonDisabled: {
        opacity: 0.36,
        cursor: "default",
    },
    roomGalleryProgress: {
        display: "flex",
        alignItems: "center",
        gap: "7px",
        minWidth: "92px",
        justifyContent: "center",
    },
    roomGalleryDot: {
        width: "5px",
        height: "5px",
        borderRadius: "50%",
        background: "rgba(129, 59, 33, 0.28)",
    },
    roomGalleryDotActive: {
        width: "28px",
        borderRadius: "999px",
        background: "#813B21",
    },

    housingSection: {
        position: "relative",
        padding: "50px 56px",
        background: "#F9DFB8",
        overflow: "hidden",
    },

    housingBackgroundWord: {
        position: "absolute",
        top: "-15px",
        left: "63%",
        transform: "translateX(-50%)",
        zIndex: 0,
        width: "max-content",
        color: "#fff",
        opacity: 0.24,
        fontSize: "clamp(60px, 8.6vw, 138px)",
        fontWeight: 800,
        lineHeight: 0.9,
        letterSpacing: "0",
        whiteSpace: "nowrap",
        pointerEvents: "none",
        userSelect: "none",
    },

    housingBackgroundWordMobile: {
        top: "4px",
        right: "-8px",
        transform: "none",
        fontSize: "clamp(42px, 14vw, 76px)",
    },

    housingMarquee: {
        position: "absolute",
        top: "46px",
        right: "-70px",
        zIndex: 2,
        width: "min(58vw, 760px)",
        height: "170px",
        pointerEvents: "none",
        overflow: "visible",
    },

    housingMarqueeMobile: {
        top: "96px",
        right: "-120px",
        width: "520px",
        height: "120px",
        opacity: 0.72,
    },

    housingMarqueeText: {
        fill: "#8A3B08",
        fontSize: "34px",
        fontWeight: 700,
        letterSpacing: "0",
    },

    housingLayer: {
        position: "relative",
        zIndex: 1,
    },

    housingHeaderBlock: {
        width: "min(calc(680px + 56px), calc(100% + 56px))",
        marginLeft: "-56px",
        padding: "32px",
        background: "rgba(133, 60, 33, 1)",
        border: "2px solid #8A3B08",
        color: "#F5F1E8",
        "--text-h": "#F5F1E8",
    },

    housingHeaderBlockMobile: {
        width: "calc(100% + 20px)",
        marginLeft: "-20px",
        padding: "20px",
    },

    housingExtraArea: {
        marginTop: "32px",
    },

    cardGrid: {
        display: "grid",
        gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
        gap: "24px",
    },

    card: {
        overflow: "hidden",
        background: "#fff",
        border: "1px solid rgba(31, 31, 31, 0.08)",
        borderRadius: "8px",
        boxShadow: "0 18px 40px rgba(31, 31, 31, 0.08)",
        cursor: "pointer",
    },

    cardImageShell: {
        padding: "16px 16px 0",
    },

    cardImage: {
        height: "250px",
        position: "relative",
        backgroundColor: "#F5F5F3",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        borderRadius: "6px",
        overflow: "hidden",
        transition: "background-image 0.3s ease",
    },
    cardImageMobile: {
        height: "220px",
    },

    tag: {
        position: "absolute",
        top: "10px",
        right: "10px",
        padding: "6px 9px",
        background: "rgba(255, 255, 255, 0.82)",
        border: "1px solid rgba(31, 31, 31, 0.06)",
        borderRadius: "4px",
        color: "#8A3B08",
        fontSize: "12px",
        fontWeight: 700,
        lineHeight: 1,
    },

    cardContent: {
        padding: "18px 20px 22px",
        fontSize: "15px",
        lineHeight: "1.55",
    },

    room: {
        color: "#6F625A",
        fontSize: "13px",
        fontWeight: 700,
        marginBottom: "8px",
    },

    cardTitle: {
        color: "#1f1f1f",
        fontSize: "20px",
        lineHeight: "1.2",
        letterSpacing: "0",
        margin: "0 0 8px",
    },

    cardDescription: {
        color: "#4E4742",
        fontSize: "14px",
        lineHeight: "1.6",
        minHeight: "4.8em",
    },

    cardPriceRow: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "12px",
        marginTop: "20px",
    },

    cardPrice: {
        color: "#1f1f1f",
        fontSize: "18px",
        fontWeight: 800,
    },

    locationSection: {
        padding: "120px 56px",
        background: "#8A3B08",
        color: "#fff",
        minHeight: "560px",
    },
    locationSectionMobile: {
        padding: "72px 20px",
    },

    locationContent: {
        display: "grid",
        gridTemplateColumns: "0.55fr 1.45fr",
        gap: "32px",
        alignItems: "center",
    },
    locationContentStack: {
        gridTemplateColumns: "1fr",
    },

    locationText: {
        color: "#F5F1E8",
        paddingLeft: "40px",
        transform: "translateY(-280px)",
    },
    locationTextReset: {
        paddingLeft: 0,
        transform: "none",
    },

    locationTitle: {
        fontSize: "clamp(28px, 4.4vw, 44px)",
        lineHeight: "1.05",
        letterSpacing: "0",
        margin: "0 0 24px",
        color: "#fff",
    },

    locationDescription: {
        fontSize: "20px",
        lineHeight: "1.8",
        maxWidth: "520px",
    },

    locationMapWrapper: {
        position: "relative",
        height: "760px",
        border: "2px solid #2b2b2b",
        overflow: "hidden",
        background: "#F4DAB6",
        boxShadow: "0 22px 46px rgba(0,0,0,0.28)",
    },
    locationMapWrapperMobile: {
        height: "min(74svh, 560px)",
        minHeight: "420px",
    },
    locationMapCanvas: {
        width: "100%",
        height: "100%",
    },
    locationMapFrameShell: {
        position: "relative",
        width: "100%",
        height: "calc(100% - 58px)",
        overflow: "hidden",
        background: "#F4DAB6",
    },
    locationFallbackMap: {
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        background:
            "linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px), radial-gradient(circle at 58% 54%, rgba(80,80,80,0.22), transparent 30%), #262626",
        backgroundSize: "185px 185px, 185px 185px, 100% 100%",
    },
    locationMapControl: {
        position: "absolute",
        top: "18px",
        left: "18px",
        zIndex: 4,
        padding: "14px 28px",
        background: "#ffffff",
        border: "1px solid rgba(31,31,31,0.12)",
        color: "#111111",
        fontSize: "19px",
        fontWeight: 800,
        lineHeight: 1,
        boxShadow: "0 1px 4px rgba(0,0,0,0.2)",
    },
    locationMapControlSecondary: {
        position: "absolute",
        top: "18px",
        left: "116px",
        zIndex: 4,
        padding: "14px 28px",
        background: "#ffffff",
        border: "1px solid rgba(31,31,31,0.12)",
        color: "#565656",
        fontSize: "19px",
        lineHeight: 1,
        boxShadow: "0 1px 4px rgba(0,0,0,0.2)",
    },
    locationMetroLine: {
        position: "absolute",
        zIndex: 2,
        height: "7px",
        background: "#a6d51b",
        borderRadius: "999px",
        boxShadow: "0 0 0 1px rgba(80,112,0,0.55), 0 0 12px rgba(166,213,27,0.18)",
        opacity: 0.95,
    },
    locationMetroLineNorth: {
        top: "29%",
        left: "-8%",
        width: "74%",
        transform: "rotate(-6deg)",
    },
    locationMetroLineEast: {
        top: "34%",
        right: "-7%",
        width: "58%",
        transform: "rotate(4deg)",
    },
    locationMetroLineSouth: {
        right: "-8%",
        bottom: "20%",
        width: "42%",
        transform: "rotate(47deg)",
    },
    locationFallbackPin: {
        position: "absolute",
        zIndex: 3,
        width: "34px",
        height: "34px",
        transform: "translate(-50%, -100%) rotate(45deg)",
        border: "4px solid #ffffff",
        borderRadius: "50% 50% 50% 0",
        background: "transparent",
        boxShadow: "0 8px 16px rgba(0,0,0,0.34)",
    },
    locationMapLabelZhongshan: {
        position: "absolute",
        top: "18%",
        left: "50%",
        color: "rgba(255,255,255,0.32)",
        fontSize: "24px",
        fontWeight: 800,
        lineHeight: 1.08,
        textAlign: "center",
    },
    locationMapLabelDatong: {
        position: "absolute",
        top: "37%",
        left: "39%",
        color: "rgba(255,255,255,0.28)",
        fontSize: "18px",
        fontWeight: 700,
        lineHeight: 1.1,
        textAlign: "center",
    },
    locationMapLabelWanhua: {
        position: "absolute",
        top: "65%",
        left: "35%",
        color: "rgba(255,255,255,0.28)",
        fontSize: "22px",
        fontWeight: 800,
        lineHeight: 1.1,
        textAlign: "center",
    },
    locationMapLabelDaan: {
        position: "absolute",
        top: "70%",
        left: "55%",
        color: "rgba(255,255,255,0.28)",
        fontSize: "24px",
        fontWeight: 800,
        lineHeight: 1.08,
        textAlign: "center",
    },
    locationMapLabelXinyi: {
        position: "absolute",
        top: "56%",
        left: "70%",
        color: "rgba(255,255,255,0.28)",
        fontSize: "19px",
        fontWeight: 800,
        lineHeight: 1.08,
        textAlign: "center",
    },
    locationMapLabelTaipei: {
        position: "absolute",
        right: "16%",
        bottom: "27%",
        color: "rgba(255,255,255,0.36)",
        fontSize: "34px",
        fontWeight: 800,
        lineHeight: 1,
        textAlign: "center",
    },
    locationAddressBar: {
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 6,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "16px",
        minHeight: "58px",
        padding: "12px 24px",
        background: "rgba(97, 97, 100, 0.98)",
        color: "#f5f5f5",
        fontSize: "18px",
        fontWeight: 700,
        lineHeight: 1.3,
        textAlign: "center",
    },
    locationAddressDot: {
        width: "18px",
        height: "18px",
        flex: "0 0 auto",
        borderRadius: "50%",
        background: "#ffffff",
        boxShadow: "0 0 0 5px rgba(255,255,255,0.2)",
    },
    locationMapIframe: {
        width: "100%",
        height: "100%",
        border: "none",
        display: "block",
    },
    locationMapWarmOverlay: {
        position: "absolute",
        inset: 0,
        zIndex: 2,
        pointerEvents: "none",
        background:
            "linear-gradient(0deg, rgba(244, 223, 190, 0.18), rgba(244, 223, 190, 0.18)), radial-gradient(circle at 50% 45%, rgba(129, 59, 33, 0.08), rgba(248, 231, 205, 0.18))",
        mixBlendMode: "multiply",
    },
    locationBrandBlock: {
        position: "absolute",
        top: "22px",
        left: "22px",
        zIndex: 6,
        padding: "14px 18px",
        background: "rgba(248, 232, 208, 0.9)",
        border: "2px solid #813B21",
        color: "#813B21",
        fontSize: "15px",
        fontWeight: 800,
        letterSpacing: "0.16em",
        boxShadow: "0 12px 26px rgba(31,31,31,0.14)",
        backdropFilter: "blur(4px)",
    },
    locationMapNotice: {
        position: "absolute",
        right: "18px",
        bottom: "18px",
        zIndex: 6,
        maxWidth: "min(360px, calc(100% - 36px))",
        padding: "10px 12px",
        background: "rgba(248, 232, 208, 0.92)",
        border: "1px solid rgba(129, 59, 33, 0.34)",
        color: "#813B21",
        fontSize: "12px",
        lineHeight: "1.45",
        fontWeight: 700,
        boxShadow: "0 10px 22px rgba(31,31,31,0.12)",
    },
    locationMapFallback: {
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "32px",
        textAlign: "center",
        color: "#813B21",
        background:
            "linear-gradient(135deg, rgba(248,232,208,0.92), rgba(215,187,146,0.72))",
    },
    locationMapFallbackTitle: {
        margin: "0 0 10px",
        fontSize: "24px",
        fontWeight: 800,
    },
    locationMapFallbackText: {
        margin: 0,
        maxWidth: "520px",
        fontSize: "15px",
        lineHeight: "1.7",
        color: "#4E4742",
    },
    locationMapCode: {
        display: "inline-block",
        marginTop: "18px",
        padding: "10px 14px",
        background: "rgba(129, 59, 33, 0.12)",
        border: "1px solid rgba(129, 59, 33, 0.32)",
        color: "#813B21",
        fontSize: "13px",
        fontWeight: 800,
    },
    locationInfoWindow: {
        minWidth: "190px",
        padding: "10px 8px 12px",
        color: "#1f1f1f",
        fontFamily: "system-ui, 'Segoe UI', sans-serif",
    },
    locationInfoTitle: {
        margin: "0 0 8px",
        color: "#1f1f1f",
        fontSize: "15px",
        lineHeight: "1.25",
    },
    locationInfoAddress: {
        margin: "0 0 12px",
        color: "#4E4742",
        fontSize: "13px",
        lineHeight: "1.5",
    },
    locationRouteLink: {
        display: "inline-flex",
        alignItems: "center",
        minHeight: "24px",
        padding: 0,
        background: "transparent",
        color: "#1a73e8",
        textDecoration: "underline",
        fontSize: "13px",
        fontWeight: 700,
    },

    locationImageWrapper: {
        position: "relative",
        border: "2px solid #1f1f1f",
        overflow: "hidden",
    },

    locationImage: {
        width: "100%",
        height: "760px",
        objectFit: "cover",
        display: "block",
    },
    locationImageMobile: {
        height: "auto",
        aspectRatio: "4 / 3",
    },
    locationLogoMarker: {
        position: "absolute",
        width: "clamp(28px, 3.4vw, 52px)",
        height: "auto",
        zIndex: 3,
        pointerEvents: "auto",
        userSelect: "none",
        transformOrigin: "50% 50%",
        filter: "drop-shadow(0 12px 14px rgba(0,0,0,0.42)) drop-shadow(0 4px 5px rgba(0,0,0,0.3))",
        cursor: "pointer",
    },
    locationLogoInfo: {
        position: "absolute",
        width: "min(220px, 48vw)",
        padding: "14px 16px 16px",
        background: "rgba(255,255,255,0.82)",
        border: "1px solid rgba(31,31,31,0.18)",
        boxShadow: "0 12px 28px rgba(0,0,0,0.18)",
        zIndex: 8,
        transform: "translate(-50%, calc(-100% - 18px))",
        backdropFilter: "blur(4px)",
    },
    locationLogoAddress: {
        color: "#1f1f1f",
        fontSize: "14px",
        lineHeight: "1.45",
    },
    locationLogoButton: {
        marginTop: "10px",
        padding: "8px 12px",
        border: "1px solid #1f1f1f",
        background: "rgba(255,255,255,0.72)",
        color: "#1f1f1f",
        fontSize: "13px",
        fontWeight: 700,
        cursor: "pointer",
    },
    footer: {
        background: "#2E4365",
        color: "#F5F1E8",
        padding: "120px 56px 48px",
    },
    footerMobile: {
        padding: "72px 20px 32px",
    },

    footerGrid: {
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: "80px",
        borderTop: "1px solid rgba(255,255,255,0.2)",
        paddingTop: "48px",
    },

    footerTitle: {
        fontSize: "20px",
        marginBottom: "32px",
        letterSpacing: "0.08em",
    },

    footerLink: {
        fontSize: "16px",
        padding: "18px 0",
        borderBottom: "1px solid rgba(255,255,255,0.12)",
        cursor: "pointer",
    },

    footerBottom: {
        marginTop: "72px",
        paddingTop: "24px",
        borderTop: "1px solid rgba(255,255,255,0.15)",
        fontSize: "14px",
        opacity: 0.7,
    },
};
