const { parentPort, workerData } = require('node:worker_threads');
const fs = require('node:fs/promises');
const ifc = require('web-ifc');

function* ids(vector) {
  for (let i = 0; i < vector.size(); i++) yield vector.get(i);
}

const scalar = value => value?.value ?? value?.representationValue;
const handles = value => Array.isArray(value) ? value : value ? [value] : [];

async function readModel(file) {
  const api = new ifc.IfcAPI();
  await api.Init();
  const model = api.OpenModel(await fs.readFile(file));
  if (model < 0) throw new Error('Das IFC-Schema konnte nicht geöffnet werden.');
  try {
    const classes = new Map();
    const entities = new Map();
    const line = handle => api.GetLine(model, handle.value);
    for (const { typeID, typeName } of api.GetAllTypesOfModel(model)) {
      if (!api.IsIfcElement(typeID) && !/^IFC(PROJECT|SITE|BUILDING|BUILDINGSTOREY|SPACE|SPATIALZONE|OPENINGELEMENT)$/i.test(typeName)) continue;
      const instances = api.GetLineIDsWithType(model, typeID);
      if (!instances.size()) continue;
      const sample = api.GetLine(model, instances.get(0));
      const entry = {
        entity: typeName, count: instances.size(),
        attributes: Object.keys(sample).filter(key => /^[A-Z]/.test(key)),
        properties: new Map(), materials: new Set()
      };
      classes.set(typeName, entry);
      for (const id of ids(instances)) entities.set(id, entry);
    }

    function addProperties(targets, definitions, origin) {
      for (const definition of handles(definitions)) {
        const set = line(definition);
        const setName = scalar(set?.Name);
        if (!setName) continue;
        for (const handle of set.HasProperties ?? set.Quantities ?? []) {
          const property = line(handle);
          const name = scalar(property?.Name);
          if (!name) continue;
          const value = property.NominalValue ?? Object.entries(property)
            .find(([key, item]) => key.endsWith('Value') && item != null)?.[1];
          const type = value?.name ?? (value?.type > 0 ? api.GetNameFromTypeCode(value.type) : undefined);
          for (const target of targets) {
            const key = JSON.stringify([setName, name, origin]);
            if (!target.properties.has(key)) {
              target.properties.set(key, { set: setName, name, origin, type, examples: new Set() });
            }
            const examples = target.properties.get(key).examples;
            const example = scalar(value);
            if (examples.size < 3 && ['string', 'number', 'boolean'].includes(typeof example)) {
              examples.add(typeof example === 'string' ? example.slice(0, 100) : example);
            }
          }
        }
      }
    }

    const typeTargets = new Map();
    for (const [relationType, origin] of [[ifc.IFCRELDEFINESBYPROPERTIES, 'Bauteil'], [ifc.IFCRELDEFINESBYTYPE, 'Typ']]) {
      for (const id of ids(api.GetLineIDsWithType(model, relationType))) {
        const relation = api.GetLine(model, id);
        const targets = new Set((relation.RelatedObjects ?? []).map(handle => entities.get(handle.value)).filter(Boolean));
        if (!targets.size) continue;
        if (origin === 'Typ') {
          const typeId = relation.RelatingType.value;
          const linked = typeTargets.get(typeId) ?? new Set();
          for (const target of targets) linked.add(target);
          typeTargets.set(typeId, linked);
        }
        const definitions = origin === 'Typ'
          ? line(relation.RelatingType)?.HasPropertySets
          : relation.RelatingPropertyDefinition;
        addProperties(targets, definitions, origin);
      }
    }

    function materialNames(material, names, visited = new Set()) {
      if (!material || visited.has(material.expressID)) return;
      visited.add(material.expressID);
      const name = scalar(material.Name);
      if (name && material.type === ifc.IFCMATERIAL) names.add(String(name).slice(0, 100));
      for (const key of ['Materials', 'Material', 'MaterialLayers', 'MaterialProfiles', 'MaterialConstituents', 'ForLayerSet', 'ForProfileSet']) {
        for (const handle of handles(material[key])) materialNames(line(handle), names, visited);
      }
    }

    for (const id of ids(api.GetLineIDsWithType(model, ifc.IFCRELASSOCIATESMATERIAL))) {
      const relation = api.GetLine(model, id);
      const names = new Set();
      materialNames(line(relation.RelatingMaterial), names);
      for (const handle of relation.RelatedObjects ?? []) {
        const target = entities.get(handle.value);
        const targets = target ? [target] : typeTargets.get(handle.value) ?? [];
        for (const entry of targets) for (const name of names) entry.materials.add(name);
      }
    }
    return {
      schema: api.GetModelSchema(model),
      classes: [...classes.values()].map(({ properties, materials, ...entry }) => ({
        ...entry, materials: [...materials],
        properties: [...properties.values()].map(property => ({ ...property, examples: [...property.examples] }))
      }))
    };
  } finally {
    api.CloseModel(model);
  }
}

readModel(workerData).then(
  model => parentPort.postMessage({ model }),
  error => parentPort.postMessage({ error: error.message })
);
