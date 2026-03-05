export const result = "success";


 export async function getData(location) {
  try {
    const data = await fetch(
      `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?key=8V3HVZGZ657H25P8HP6FN7CUA`,
    );
    if (!data.ok) {
      throw new Error(data.status);
    }
    const data1 = await data.json();
    console.log(data1);
    console.log(data1.days[0].hours[0].conditions.toLowerCase());
    return data1;
  } catch (error) {
    console.error(error);
  }
}


