export default (bodyData, acceptedProperties) => {
  for (const key in bodyData) {
    if (!acceptedProperties.includes(key)) {
      delete bodyData[key];
    }
  }
};
