(function (root, factory) {
  if (typeof module !== "undefined" && module.exports) {
    module.exports = factory();
  } else {
    root.ArmorLogic = factory();
  }
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  function filterRows(data, filters) {
    filters = filters || {};
    return data.filter(function (row) {
      if (filters.archetype && row.archetype !== filters.archetype) return false;
      if (filters.slot && row.slot !== filters.slot) return false;
      if (filters.set && row.set !== filters.set) return false;
      if (filters.minDefense && (row.defense === null || row.defense < filters.minDefense)) return false;
      return true;
    });
  }

  function sortRows(rows, key, dir) {
    key = key || "name";
    var mult = dir === "desc" ? -1 : 1;
    return rows.slice().sort(function (a, b) {
      var av = a[key];
      var bv = b[key];
      if (av === null && bv === null) return 0;
      if (av === null) return 1;
      if (bv === null) return -1;
      if (typeof av === "number" && typeof bv === "number") return (av - bv) * mult;
      return String(av).localeCompare(String(bv)) * mult;
    });
  }

  function buildSets(rows) {
    var sets = {};
    rows.forEach(function (row) {
      if (!row.set) return;
      if (!sets[row.set]) {
        sets[row.set] = { name: row.set, archetype: row.archetype, bonus: row.set_bonus, pieces: [], totalDefense: 0 };
      }
      sets[row.set].pieces.push(row);
      sets[row.set].totalDefense += row.defense || 0;
    });
    return Object.keys(sets)
      .sort()
      .map(function (k) { return sets[k]; });
  }

  function uniqueSorted(values) {
    return Array.from(new Set(values.filter(function (v) { return v !== null && v !== undefined && v !== ""; })))
      .sort(function (a, b) { return String(a).localeCompare(String(b)); });
  }

  return {
    filterRows: filterRows,
    sortRows: sortRows,
    buildSets: buildSets,
    uniqueSorted: uniqueSorted
  };
});
