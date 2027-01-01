(()=>{const C=window.COURSE;
`Heredity is|the passing of traits from one generation to the next|the removal of waste|the growth of one cell|the study of habitats|Your notes define it as transmission of traits from parents to offspring.
Who is the monk who studied inheritance with pea plants?|Gregor Mendel|Charles Darwin|Carl Linnaeus|Louis Pasteur|Mendel bred peas over many generations.
Mendel's experimental plant was|Pisum sativum|Zea mays|Mucor|Rhizopus|Pisum sativum is the garden pea.
Alleles of a trait separating into different gametes is the principle of|segregation|independent assortment|co-dominance|crossing over|Only one allele of the pair goes to each offspring from a parent.
Genes for different traits passing independently is|independent assortment|segregation|fertilization|mitosis|Flower colour does not decide seed colour.
The observable characteristic of an organism is its|phenotype|genotype|genome|ploidy|Genotype is the allele make up; phenotype is what you see.
All of an organism's genetic material is its|genome|phenotype|gamete|spindle|The genome contains all its genes.
If both parents are carriers (Qq), the chance a child has the recessive condition is|25 percent|50 percent|75 percent|100 percent|Only qq shows it: one of four combinations.
A mother AO and a father OO can have a child of group A with chance|50 percent|25 percent|75 percent|0 percent|The mother passes A or O; the father passes O.
When both alleles contribute equally to the trait, it is|co-dominance|recessive inheritance|segregation|Y linkage|Neither allele hides the other.
Which is NOT a cause of variation given in your notes?|Acquired body weight|Mutation|Gene flow|Sexual reproduction|Acquired traits are not inherited.
A cell with two sets of chromosomes is|diploid|haploid|aneuploid|a spore|Diploid is written 2n; haploid is n.
An embryo developing from an unfertilized egg is|parthenogenesis|budding|fragmentation|syngamy|It occurs in some insects, fish and reptiles.
DNA is copied during which stage of the cell cycle?|S phase|G1|G2|Cytokinesis|S stands for synthesis.
Division of the cytoplasm is called|cytokinesis|karyotype|synapsis|syngamy|It follows nuclear division.
Spindle fibres attach to the chromosome at the|kinetochore|telomere|nucleolus|cell wall|Kinetochores form at the centromere region.
Homologous chromosomes pair during|prophase I|anaphase II|metaphase II|interphase|This pairing is called synapsis.
Crossing over occurs between|non-sister chromatids of homologous chromosomes|sister chromatids only|two nuclei|two ribosomes|It happens in prophase I and creates variation.
Homologous chromosomes separate in|anaphase I|anaphase II|mitotic anaphase|telophase II|Sister chromatids stay joined until anaphase II.
A cell plate forms during division in|plant cells|animal cells|bacteria only|viruses|Animal cells form a cleavage furrow instead.
Intraspecific competition is between|members of the same species|different species|plants and soil|predator and prey|Intra means within.
Competition affects the two organisms as|minus and minus|plus and plus|plus and zero|plus and minus|Both pay a cost.
A tick feeding on a dog is an|ectoparasite|endoparasite|saprotroph|commensal|Ecto means outside.
Plasmodium in human blood is an|endoparasite|ectoparasite|predator|epiphyte|It lives inside and causes malaria.
Mistletoe on a tree is a|hemiparasite|decomposer|predator|commensal|It photosynthesizes but takes water and minerals.
Rhizobium and legumes show|mutualism|parasitism|competition|predation|The plant gets nitrogen; bacteria get food and shelter.
An orchid growing on a branch without harming the tree shows|commensalism|mutualism|parasitism|amensalism|One benefits, the other is little affected.
An organism inhibited while the other is unaffected shows|amensalism|commensalism|mutualism|predation|The signs are minus and zero.
An animal that eats dead particles, like an earthworm, is a|detritivore|saprotroph|parasite|producer|Saprotrophs digest outside the body and then absorb.
Symbiosis means|a close lasting association between species|only both benefiting|only predation|no interaction|It includes mutualism, commensalism and parasitism.`.split('\n').forEach(l=>{const a=l.split('|'),p=C.obj.length%4,o=a.slice(2,5);o.splice(p,0,a[1]);C.obj.push([a[0],...o,p,a[5]])});
[['(Notes) State Mendel’s principles of segregation and independent assortment.','separate,allele,gamete,independent,trait','Segregation: the two alleles for a trait separate, and each parent passes only one to an offspring. Independent assortment: alleles for different traits pass independently, giving new combinations.'],
['(Notes) Explain genotype and phenotype, dominant and recessive, with eye colour.','genotype,phenotype,dominant,recessive,brown','Genotype is the allele make up; phenotype is what is seen. Brown (B) is dominant over blue (b). BB and Bb give brown eyes; only bb gives blue.'],
['(Notes) State the importance of variation.','adapt,heredity,evolution,species,surviv','Variation lets organisms adapt to change, forms a basis of heredity, gives raw material for evolution and new species, and may help survival, as with green beetles hidden from crows.'],
['(Notes) Compare asexual and sexual reproduction with benefits and limitations.','one parent,gamete,variation,rapid,fertili','Asexual: one parent, no gametes, rapid, offspring similar, so low diversity. Sexual: gametes fuse at fertilization, offspring vary, which helps adaptation, but it is slower and usually needs a mate.'],
['(Notes) Describe the cell cycle.','g1,synthesis,g2,mitosis,cytokinesis','G1: growth and preparation. S, synthesis: DNA is copied. G2: more growth and checking. M: mitosis, then cytokinesis divides the cytoplasm.'],
['(Notes) Give the sources of variation in sexual reproduction.','crossing,assortment,random,mutation','Crossing over in prophase I, independent assortment of homologous pairs, random fertilization and mutation.'],
['(Notes) Explain parasitism with types and examples.','host,ecto,endo,benefit,harm','The parasite benefits from a host and reduces its fitness. Ectoparasites live outside, such as lice and ticks. Endoparasites live inside, such as tapeworm and Plasmodium.'],
['(Notes) Explain saprotrophy and its importance.','dead,enzyme,absorb,nutrient,fung','Saprotrophs, mainly fungi and bacteria, release enzymes onto dead matter, digest it outside and absorb it. They recycle minerals to soil, prevent build up of remains and release carbon dioxide.']].forEach(x=>C.essays.push({q:x[0],v:null,k:x[1].split(','),s:x[2]}));
C.summary.push(
['Notes: Heredity and Mendel','Heredity passes traits from parents to offspring; genetics studies it. Mendel used pea plants and seven traits such as flower colour and seed shape. His ideas: traits are separate units, alleles come in forms, one can dominate, they segregate into gametes, and different traits assort independently.'],
['Notes: Inheritance patterns','Autosomal dominant and recessive, X linked dominant and recessive, Y linked, co-dominant and mitochondrial. Carrier parents Qq × Qq give 25% affected, 50% carriers, 25% unaffected non carriers.'],
['Notes: Chromosomes','DNA and protein form chromatin, which condenses into chromosomes. Sister chromatids are copies joined at the centromere. Homologous chromosomes are a pair, one from each parent. Haploid n, diploid 2n.'],
['Notes: Asexual reproduction','Binary fission, budding, fragmentation, vegetative propagation, spores and parthenogenesis. Fast and needs no mate, but gives little diversity.'],
['Notes: Mitosis','Prophase: chromosomes condense, spindle forms. Prometaphase: nuclear envelope breaks, fibres attach. Metaphase: line up in the middle. Anaphase: chromatids separate. Telophase: new nuclei. Cytokinesis: furrow in animals, cell plate in plants.'],
['Notes: Meiosis','One DNA copy, two divisions. Meiosis I separates homologous pairs, with pairing and crossing over. Meiosis II separates sister chromatids. Usually four haploid products; in egg formation one large egg and polar bodies.'],
['Notes: Interactions','Competition (both lose). Predation and parasitism (one gains, one harmed). Mutualism (both gain). Commensalism (one gains, other unaffected). Amensalism (one harmed, other unaffected).'],
['Notes: Why interactions matter','They control populations, drive natural selection, shape communities, move energy along food chains and recycle nutrients.']);})();
