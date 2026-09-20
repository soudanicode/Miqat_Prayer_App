
const useGeolocation =()=>{

    useEffect(() => {
        if ("geolocation" in navigator) {
          navigator.geolocation.getCurrentPosition(
            (position) => {
                const latitude=position.coords.altitude
                const longitude=position.coords.longitude
              
            //   const defaultAutoWilaya = algerianWilayas.find(w => w.id === 16); // الجزائر العاصمة
              
            //   setSelectedWilaya(defaultAutoWilaya);
            //   setIsAutoDetected(true);
            },
            (error) => {
              console.log("تعذر الحصول على الموقع تلقائياً");
            }
          );
        }
      }, []);
}
  
useGeolocation( )