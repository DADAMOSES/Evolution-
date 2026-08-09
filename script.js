const articles = {
  evolution: ["What Is Evolution?", "Evolution is the change in inherited characteristics of populations over generations. It occurs through processes such as natural selection, genetic drift, mutation and gene flow."],
  selection: ["Natural Selection", "Natural selection is a process in which individuals with inherited characteristics that improve survival or reproduction tend to leave more offspring. Over generations, those characteristics can become more common in the population."],
  evidence: ["Evidence for Evolution", "Important evidence includes the fossil record, similarities in body structures, embryological patterns, biogeography, and similarities in DNA and proteins. Together, these provide strong evidence for common ancestry and evolutionary change."],
  variation: ["Variation & Mutation", "Individuals in a population are not genetically identical. Mutation can create new genetic variants, while processes such as recombination create new combinations of existing variants. Variation is important because selection can act on inherited differences."],
  adaptation: ["Adaptation", "An adaptation is an inherited trait that increases fitness in a particular environment. Adaptations arise over generations as evolutionary processes change the frequency of traits in populations."],
  human: ["Human Evolution", "Modern humans belong to the species Homo sapiens. Human evolution involved many ancestral populations and species, with changes in anatomy, behaviour and genetics occurring over a long period."]
};

function showMore(key) {
  document.getElementById("modal-title").textContent = articles[key][0];
  document.getElementById("modal-text").textContent = articles[key][1];
  document.getElementById("modal").style.display = "flex";
}
function closeModal(event) {
  if (!event || event.target.id === "modal" || event.target.classList.contains("close")) {
    document.getElementById("modal").style.display = "none";
  }
}
