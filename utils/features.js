exports.features = (query, queryString) => {

  // ========================search=======================
  if (queryString.search) {
    const keyword = queryString.search;
    query = query.find({
      $or: [
        { name: { $regex: keyword, $options: "i" } },
        { city: { $regex: keyword, $options: "i" } },
        { email: { $regex: keyword, $options: "i" } }
      ]
    });
  }

  // ========================sort=======================
  if (queryString.sort) {
    const sortedBy = queryString.sort.split(",").join(" ");
    query = query.sort(sortedBy);
  } else {
    query = query.sort("-createdAt");
  }

  // ========================fields=======================
  if (queryString.fields) {
    const fields = queryString.fields.split(",").join(" ");
    query = query.select(fields);
  }

  // ========================pagination=======================
  const limit = parseInt(queryString.limit) ||20;
  const page = parseInt(queryString.page) || 1;
  const skip = (page - 1) * limit;
  query = query.limit(limit).skip(skip);

  return query;
};
