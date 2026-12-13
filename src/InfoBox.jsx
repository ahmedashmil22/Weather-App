import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import SnowingIcon from '@mui/icons-material/Snowing';
import SunnyIcon from '@mui/icons-material/Sunny';
import FoggyIcon from '@mui/icons-material/Foggy';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import WbCloudyIcon from '@mui/icons-material/WbCloudy';
import './InfoBox.css';

export default function InfoBox({ info }) {
    const FOG_URL = "https://images.unsplash.com/photo-1777985424286-c18783b16861?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D";

    const HOT_URL = "https://images.unsplash.com/photo-1524594081293-190a2fe0baae?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D";
    const SNOW_URL = "https://images.unsplash.com/photo-1612208695882-02f2322b7fee?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D";
    const RAIN_URL = "https://images.unsplash.com/photo-1769411972457-e89bb3350ac6?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D";
    const COLD_URL = FOG_URL;

    const PLEASANT_URL = "https://static.vecteezy.com/system/resources/thumbnails/059/550/821/small/sunny-summer-landscape-with-fluffy-white-clouds-over-a-field-of-wildflowers-photo.jpg";

    const getCondition = ({ weather, temp }) => {
    if (/snow|sleet/.test(weather) || temp <= 6) return "snow";
    if (/rain|drizzle|thunderstorm/.test(weather)) return "rain";
    if (/fog|mist|haze|smoke/.test(weather)) return "fog";
    if (temp <= 20 && temp > 6) return "cold";
    if (temp >= 30) return "hot";
    return "pleasant";
    };

    const THEMES = {
        snow: { image: SNOW_URL, Icon: SnowingIcon },
        rain: { image: RAIN_URL, Icon: ThunderstormIcon },
        fog: { image: FOG_URL, Icon: FoggyIcon },
        cold: { image: COLD_URL, Icon: AcUnitIcon },
        hot: { image: HOT_URL, Icon: SunnyIcon },
        pleasant: { image: PLEASANT_URL, Icon: WbCloudyIcon },
    };

    const { image, Icon } = THEMES[getCondition(info)];

    return(
        <div className="InfoBox">
            
        <div className="cardContainer">
            <Card sx={{ maxWidth: 345 }}>
                <CardMedia
                    sx={{ height: 140 }}
                    image={image}
                    title="info.weather"
                />
                <CardContent>
                    <Typography gutterBottom variant="h5" component="div">
                    {info.city}
                    <Icon sx={{ verticalAlign: 'middle' }} />
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }} component={"span"}>
                    <p>Temparature: {info.temp}&deg;C</p>
                    <p>Humidity: {info.humidity}</p>
                    <p>Minimum Temperature: {info.tempMin}&deg;C</p>
                    <p>Maximum Temperature: {info.tempMax}&deg;C</p>
                    <p>The weather can be described as <i>{info.weather}</i> and Feels Like {info.feelsLike}&deg;C</p>
                    </Typography>
                </CardContent>
            </Card>
        </div>
        </div>
    )
}