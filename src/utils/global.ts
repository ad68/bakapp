import moment from "moment-jalaali"

moment.loadPersian({
    usePersianDigits: false,
    dialect: "persian-modern", // این خط باعث میشه «مرداد» بشه، نه «امرداد»
});
export const persianToEnglishNumber = (input: string) => {
    const persianDigits: string[] = [
        '۰',
        '۱',
        '۲',
        '۳',
        '۴',
        '۵',
        '۶',
        '۷',
        '۸',
        '۹',
    ]
    const englishDigits: string[] = [
        '0',
        '1',
        '2',
        '3',
        '4',
        '5',
        '6',
        '7',
        '8',
        '9',
    ]

    return input
        .split('')
        .map((char: string): string => {
            const index = persianDigits.indexOf(char)
            return index !== -1 ? englishDigits[index] : char
        })
        .join('')
}
export const convertPersianNumbersToEnglish = (input: string): string => {
    const persianNumbers = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
    const englishNumbers = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];

    return input.replace(/[۰-۹]/g, (char) => {
        const index = persianNumbers.indexOf(char);
        return index !== -1 ? englishNumbers[index] : char;
    });
}
export const gregorianToJalali = (value: string | undefined) => {
    if (value) {
        const persianDate = moment(value).format('jYYYY/jMM/jDD')
        return persianDate
    } else {
        return value
    }
}
export const jalaliToGregorian = (value: string) => {
    if (value) {
        const greDate = moment(
            convertPersianNumbersToEnglish(value),
            'jYYYY/jMM/jDD',
        ).format('YYYY-MM-DD')
        return greDate
    }
    return ''
}
export const GregorianToJalaliMonthName = (value: string | undefined) => {
    if (value) {
        return moment(value).format('jD jMMMM jYYYY');
    } else {
        return value
    }

}
export const dateToTime = (value: string | undefined) => {
    if (value) {

        return moment(value).format("HH:mm")
    }
    return ''
}
export const gregorianToJalaliDateTime = (value: string) => {
    if (value) {
        return `${gregorianToJalali(value)} ${moment(value).format("HH:mm")}`
    }
    return ''
}
export const scrollToTop = () => {
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
};
export const getPersianDate = (): string => {
    const now = moment();
    return `${now.format("dddd")} ${now.format("jD")} ${now.format("jMMMM")} ${now.format("jYYYY")}`;
}
export const convertToBase64 = (file: File) => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();

        reader.readAsDataURL(file);

        reader.onload = () => {
            resolve(reader.result as string);
        };

        reader.onerror = error => {
            reject(error);
        };
    });
};
export const getExtensionFromFileName = (filename: string): string | null => {
    const match = filename.match(/\.([a-zA-Z0-9]+)$/);
    return match ? match[1].toLowerCase() : null;
};
export const getImageFormatFromBase64 = (base64: string): string | null => {
    const match = base64.match(/^data:image\/([a-zA-Z0-9+]+);base64,/);
    return match ? match[1] : null;
};
export const getBase64Extension = (base64String: string) => {
    const mime = base64String.match(/^data:([^;]+);base64,/);
    if (!mime) return null;

    const mimeType = mime[1];
    const extensions: any = {
        'image/jpeg': 'jpg',
        'image/png': 'png',
        'image/gif': 'gif',
        'image/webp': 'webp',
        'image/svg+xml': 'svg',
        'image/bmp': 'bmp',
        'image/tiff': 'tiff',
        'application/pdf': 'pdf',
        'video/mp4': 'mp4',
        'video/webm': 'webm',
        'audio/mpeg': 'mp3',
        'audio/wav': 'wav',
        'text/plain': 'txt',
        'text/html': 'html',
        'application/json': 'json',
        'application/zip': 'zip',
    };

    return extensions[mimeType] ?? mimeType.split('/')[1];
}
export const getPureBase64 = (base64: string): string => {
    const index = base64.indexOf("base64,");
    return index !== -1 ? base64.slice(index + 7) : base64;
};
/* export const WKTToPolygon = (wkt: string): [number, number][] => {
    if (!wkt.startsWith("POLYGON ((") || !wkt.endsWith("))")) {
        throw new Error("Invalid WKT POLYGON format");
    }
    const coordinatesPart = wkt
        .replace("POLYGON ((", "")
        .replace("))", "")
        .trim();

    const points = coordinatesPart.split(",").map((point) => {
        const [lng, lat] = point.trim().split(" ").map(Number);
        return [lat, lng] as [number, number];
    });

    return points;
}; */
export const WKTToPolygon = (wkt: string): [number, number][] => {
    if (!wkt.toUpperCase().startsWith("POLYGON")) {
        throw new Error("Invalid WKT POLYGON format");
    }

    // حذف "POLYGON" + فاصله‌ها + پرانتزهای اضافی
    const coordinatesPart = wkt
        .replace(/^POLYGON\s*\(\(/i, "")  // POLYGON (( با هر فاصله
        .replace(/\)\)\s*$/, "")          // )) در انتها
        .trim();

    if (!coordinatesPart) return [];

    const points: [number, number][] = coordinatesPart.split(",").map((point) => {
        const [lng, lat] = point.trim().split(/\s+/).map(Number);
        return [lat, lng];
    });

    return points;
};
export const convertToJSONStringWithEscapes = (input: Record<string, any>): string => {
    const jsonString = JSON.stringify(input);
    return jsonString
    /* return JSON.stringify(jsonString); */
}
export const parseEscapedJson = (input: string): Record<string, unknown> => {
    try {
        const cleaned = input.replace(/\\"/g, '"'); // حذف اسلش‌ها
        return JSON.parse(cleaned);
    } catch (error) {
        console.error("Invalid JSON string:", error);
        return {};
    }
}
export const toPersianDate = (date: Date): string => {
    // باید جلالی رو فعال کنیم
    moment.loadPersian({ dialect: "persian-modern", usePersianDigits: false });

    return moment(date).format("jYYYY/jMM/jDD"); // jYYYY,jMM,jDD برای سال، ماه، روز شمسی
}
export const shamsiToMiladi = (value: any) => {
    if (value) {
        return jalaliToGregorian(toPersianDate(value))
    }
    else {
        return value
    }
}
export const JSONStringToObject = <T = Record<string, any>>(str: string): T | null => {
    try {
        return JSON.parse(str);
    } catch (error) {
        console.error("Invalid JSON string:", error);
        return null;
    }
};
export const plus1000 = (value: any) => {
    if (Number(value) > 1000) {
        return "1000+"
    }
    else {
        return value
    }
}
export const objectToQueryString = (obj: Record<string, any>): string => {
    const filteredObj = Object.fromEntries(
        Object.entries(obj).filter(
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
            ([_, value]) =>
                value !== null &&
                value !== undefined &&
                value !== '' &&
                (!Array.isArray(value) || value.length > 0),
        ),
    )
    const params = new URLSearchParams(filteredObj)
    return params.toString()
}
export const polygonToWKT = (polygon: [number, number][]): string => {
    if (!polygon?.length) return "";

    const closedPolygon = [...polygon];
    const [firstLat, firstLng] = polygon[0];
    const [lastLat, lastLng] = polygon[polygon.length - 1];

    // اطمینان از بسته بودن پلی‌گان
    if (firstLat !== lastLat || firstLng !== lastLng) {
        closedPolygon.push([firstLat, firstLng]);
    }

    const coordinates = closedPolygon
        .map(([lat, lng]) => `${lng} ${lat}`) // ترتیب WKT: lng lat
        .join(", ");

    return `POLYGON ((${coordinates}))`;
};
export const downloadBase64FromApi = async (item: any, base64: string) => {
    const mimeType = `application/${item.extension.replace(".", "")}`;
    const byteCharacters = atob(base64);
    const byteArray = new Uint8Array([...byteCharacters].map(c => c.charCodeAt(0)));
    const blob = new Blob([byteArray], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = item?.name;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
};
export function formDataToObject(formData: FormData): Record<string, any> {
    const obj: Record<string, any> = {};
    formData.forEach((value, key) => {

        if (obj[key]) {
            if (Array.isArray(obj[key])) {
                obj[key].push(value);
            } else {
                obj[key] = [obj[key], value];
            }
        } else {
            obj[key] = value;
        }
    });
    return obj;
}

export function objectToFormData(obj: Record<string, any>): FormData {
    const formData = new FormData();

    for (const key in obj) {
        if (Array.isArray(obj[key])) {
            obj[key].forEach((value: any) => formData.append(key, value));
        } else {
            formData.append(key, obj[key]);
        }
    }

    return formData;
}
export function base64ToFile(base64String: string, fileName: string): File {
    const arr = base64String.split(',');
    const mime = arr[0].match(/:(.*?);/)![1];
    const bstr = atob(arr[1]);
    let n = bstr.length;
    const u8arr = new Uint8Array(n);

    while (n--) {
        u8arr[n] = bstr.charCodeAt(n);
    }
    return new File([u8arr], fileName, { type: mime });
}
export function hasKeyInObj(obj: any, targetKey: string): boolean {
    if (obj === null || typeof obj !== "object") return false;

    if (Object.prototype.hasOwnProperty.call(obj, targetKey)) {
        return true;
    }

    for (const key in obj) {
        if (hasKeyInObj(obj[key], targetKey)) {
            return true;
        }
    }

    return false;
}
export const hasValue = (value: any) => {
    if (value !== null && value !== "" && value !== undefined && !Number.isNaN(value)) {
        return true
    }
    else {
        return false
    }
}
export function removeKeys(obj: any, key1: any, key2: any) {
    const newObj = { ...obj };
    delete newObj[key1];
    delete newObj[key2];
    return newObj;
}
export function startCountdown(targetDate: Date | string | number) {
    const countdownEl = document.getElementById("countdown");
    if (!countdownEl) return;

    const target = new Date(targetDate).getTime();

    let timer: ReturnType<typeof setInterval>;

    function update() {
        const now = Date.now();
        const distance = target - now;

        if (countdownEl && distance <= 0) {
            countdownEl.innerText = "به زودی 🎉";
            clearInterval(timer);
            return;
        }

        const seconds = Math.floor((distance / 1000) % 60);
        const minutes = Math.floor((distance / (1000 * 60)) % 60);
        const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        if (countdownEl) {
            countdownEl.innerText =
                `${days} روز ${hours} ساعت ${minutes} دقیقه ${seconds} ثانیه`;
        }

    }

    update();
    timer = setInterval(update, 1000);
}


type Point = [number, number];

export const normalizeWKTPolygon = (wkt: string): string => {
    const coords: Point[] = wkt
        .replace(/POLYGON\s*\(\(/i, "")
        .replace(/\)\)/, "")
        .split(",")
        .map((pair) => {
            const [x, y] = pair.trim().split(/\s+/).map(Number);
            return [x, y] as Point;
        });
    const closed =
        coords[0][0] === coords[coords.length - 1][0] &&
        coords[0][1] === coords[coords.length - 1][1];
    const pts = closed ? coords.slice(0, -1) : [...coords];
    let sum = 0;
    for (let i = 0; i < pts.length; i++) {
        const [x1, y1] = pts[i];
        const [x2, y2] = pts[(i + 1) % pts.length];
        sum += (x2 - x1) * (y2 + y1);
    }
    if (sum > 0) pts.reverse();
    const normalizedCoords = [...pts, pts[0]];
    const coordStr = normalizedCoords.map(([x, y]) => `${x} ${y}`).join(", ");
    return `POLYGON ((${coordStr}))`;
}

export const numberWithCommas = (num: number | string | undefined) => {
    if (num) {
        if (hasValue(num)) {
            return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',')
        } else {
            return num
        }
    } else {
        return num
    }

}

export const getFormDataTotalSize = (formData: FormData) => {
    let total = 0

    for (const [_, value] of formData.entries()) {
        if (value instanceof File) {
            total += value.size
        } else if (typeof value === "string") {

            total += new TextEncoder().encode(value).length
        }
    }

    const sizeInMB = total / (1024 * 1024)
    console.log(`✅ Total FormData size: ${sizeInMB.toFixed(2)} MB`)
    return sizeInMB
}
export const toDropDownList = ({ list, label, value }: { list: Array<any>, label: any, value: any }) => {
    let arr: any = []
    list.forEach((item) => {
        arr.push({ label: item[label], value: item[value] })
    })
    return arr
}

export const downloadBase64File = (base64String: string, filename: string) => {

    let mimeType = '';
    let base64Data = base64String;

    const dataUrlMatch = base64String.match(/^data:(.*?);base64,/);
    if (dataUrlMatch) {
        mimeType = dataUrlMatch[1];
        base64Data = base64String.replace(/^data:.*?;base64,/, '');
    }


    const binaryString = atob(base64Data);
    const bytes = new Uint8Array(binaryString.length);

    for (let i = 0; i < binaryString.length; i++) {
        bytes[i] = binaryString.charCodeAt(i);
    }

    const mimeToExt: Record<string, string> = {
        'image/jpeg': '.jpg',
        'image/jpg': '.jpg',
        'image/png': '.png',
        'image/gif': '.gif',
        'image/webp': '.webp',
        'image/svg+xml': '.svg',
        'application/pdf': '.pdf',
        'text/plain': '.txt',
        'text/html': '.html',
        'application/json': '.json',
        'application/zip': '.zip',
        'application/x-zip-compressed': '.zip',
        'video/mp4': '.mp4',
        'audio/mpeg': '.mp3',
        'application/msword': '.doc',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document': '.docx',
        'application/vnd.ms-excel': '.xls',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': '.xlsx'
    };
    let finalFilename = filename;
    if (mimeType && !filename.includes('.')) {
        const extension = mimeToExt[mimeType] || '';
        finalFilename = filename + extension;
    }
    const blob = new Blob([bytes], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = finalFilename;
    link.click();
    URL.revokeObjectURL(url);
}
export function latLngToUTM(lat: any, lon: any) {
    const a = 6378137;
    const f = 1 / 298.257223563;
    const k0 = 0.9996;

    const lonRad = lon * (Math.PI / 180);
    const latRad = lat * (Math.PI / 180);


    let zone = Math.floor((lon + 180) / 6) + 1;


    if (lat >= 56.0 && lat < 64.0 && lon >= 3.0 && lon < 12.0) zone = 32;

    const lonOrigin = (zone - 1) * 6 - 180 + 3;
    const lonOriginRad = lonOrigin * (Math.PI / 180);

    const e2 = 2 * f - Math.pow(f, 2);
    const ep2 = e2 / (1 - e2);

    const N = a / Math.sqrt(1 - e2 * Math.pow(Math.sin(latRad), 2));
    const T = Math.pow(Math.tan(latRad), 2);
    const C = ep2 * Math.pow(Math.cos(latRad), 2);
    const A = (lonRad - lonOriginRad) * Math.cos(latRad);

    const M = a * (
        (1 - e2 / 4 - 3 * Math.pow(e2, 2) / 64 - 5 * Math.pow(e2, 3) / 256) * latRad -
        (3 * e2 / 8 + 3 * Math.pow(e2, 2) / 32 + 45 * Math.pow(e2, 3) / 1024) * Math.sin(2 * latRad) +
        (15 * Math.pow(e2, 2) / 256 + 45 * Math.pow(e2, 3) / 1024) * Math.sin(4 * latRad) -
        (35 * Math.pow(e2, 3) / 3072) * Math.sin(6 * latRad)
    );


    let easting = k0 * N * (
        A + (1 - T + C) * Math.pow(A, 3) / 6 +
        (5 - 18 * T + Math.pow(T, 2) + 72 * C - 58 * ep2) * Math.pow(A, 5) / 120
    ) + 500000.0;


    let northing = k0 * (
        M + N * Math.tan(latRad) * (
            Math.pow(A, 2) / 2 +
            (5 - T + 9 * C + 4 * Math.pow(C, 2)) * Math.pow(A, 4) / 24 +
            (61 - 58 * T + Math.pow(T, 2) + 600 * C - 330 * ep2) * Math.pow(A, 6) / 720
        )
    );


    if (lat < 0) {
        northing += 10000000.0;
    }

    return {
        zone: zone,
        hemisphere: lat >= 0 ? 'N' : 'S',
        easting: parseFloat(easting.toFixed(2)),
        northing: parseFloat(northing.toFixed(2))
    };
}
export function utmToLatLng(easting: any, northing: any, zone: any, hemisphere = "N") {
    const a = 6378137;
    const e = 0.081819191;
    const k0 = 0.9996;
    let x = easting - 500000;
    let y = northing;
    if (hemisphere === "S") {
        y -= 10000000;
    }
    const lonOrigin = (zone - 1) * 6 - 180 + 3;
    const M = y / k0;
    const mu =
        M /
        (a *
            (1 -
                Math.pow(e, 2) / 4 -
                (3 * Math.pow(e, 4)) / 64 -
                (5 * Math.pow(e, 6)) / 256));
    const e1 = (1 - Math.sqrt(1 - e * e)) / (1 + Math.sqrt(1 - e * e));
    const phi1 =
        mu +
        (3 * e1) / 2 * Math.sin(2 * mu) +
        (21 * Math.pow(e1, 2)) / 16 * Math.sin(4 * mu) +
        (151 * Math.pow(e1, 3)) / 96 * Math.sin(6 * mu);

    const C1 = Math.pow(e * Math.cos(phi1), 2) / (1 - e * e);
    const T1 = Math.pow(Math.tan(phi1), 2);
    const N1 = a / Math.sqrt(1 - Math.pow(e * Math.sin(phi1), 2));
    const R1 =
        (a * (1 - e * e)) /
        Math.pow(1 - Math.pow(e * Math.sin(phi1), 2), 1.5);
    const D = x / (N1 * k0);
    let lat =
        phi1 -
        (N1 * Math.tan(phi1)) /
        R1 *
        (D * D / 2 -
            (5 + 3 * T1 + 10 * C1 - 4 * C1 * C1) *
            Math.pow(D, 4) /
            24);
    let lon =
        (D -
            (1 + 2 * T1 + C1) * Math.pow(D, 3) / 6) /
        Math.cos(phi1);
    lat = (lat * 180) / Math.PI;
    lon = lonOrigin + (lon * 180) / Math.PI;
    return {
        lat,
        lng: lon
    };
}

export function downloadKml(kmlText: string, fileName = "polygon.kml") {
    if (typeof kmlText !== "string" || !kmlText.trim()) {
        throw new Error("kmlText must be a non-empty string");
    }

    const blob = new Blob([kmlText], {
        type: "application/vnd.google-earth.kml+xml;charset=utf-8",
    });

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = fileName.endsWith(".kml") ? fileName : `${fileName}.kml`;
    a.style.display = "none";

    document.body.appendChild(a);
    a.click();

    // cleanup
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}
export const downloadPdf = async (urlSrc: string) => {
    try {
        const response = await fetch(urlSrc);

        if (!response.ok) {
            throw new Error('خطا در دریافت فایل');
        }

        const blob = await response.blob();

        const url = URL.createObjectURL(blob);

        const a = document.createElement('a');
        a.href = url;
        a.download = 'personnel-card.pdf';

        document.body.appendChild(a);
        a.click();
        a.remove();

        URL.revokeObjectURL(url);
    } catch (error) {
        console.error('Download PDF Error:', error);
    }
};