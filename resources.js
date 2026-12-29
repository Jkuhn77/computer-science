// Add entries inside the catalogue. Keep each id unique within its course.
// Images go in resources/<course>/<topic>/<id>/01.webp, 02.webp and so on.
// Example entry (remove the // and add a folder before using)
// {course:'gcse',topic:'1.1',id:'binary',title:'Binary numbers',description:'Convert binary values.',slides:[['Place value'],['Conversions']]},
// For KS3 use course:'ks3' and a topic such as 'python'.
// Each slide can also include a correction as a second string.
const catalogue = [
 {course:'alevel',id:'memory-allocation',topic:'16.1',title:'Memory allocation',description:'Compare single allocation, paging and segmentation. Check the worked examples for fragmentation.',slides:[
  [
    "Single contiguous allocation"
  ],
  [
    "Paging and page tables"
  ],
  [
    "Segmentation"
  ],
  [
    "External fragmentation and compaction"
  ],
  [
    "Internal and external fragmentation"
  ],
  [
    "Segment address translation"
  ],
  [
    "Can a 5 KB segment fit?"
  ]
]},
 {course:'alevel',id:'virtual-memory',topic:'16.1',title:'Virtual memory',description:'Compare whole-process swapping with demand paging and explain the impact on disk activity.',slides:[['Demand paging and disk activity']]},
 {course:'alevel',id:'interrupts',topic:'16.1',title:'Interrupts',description:'Follow a CPU response from interrupt request to resumption, then explore priority levels.',slides:[['The interrupt cycle'],['Interrupt priority levels']]},
];

const noteCourses = ['alevel','gcse','ks3']
const noteParams = new URLSearchParams(location.search)
const fixedCourse = document.currentScript.dataset.course
const requestedCourse = fixedCourse || noteParams.get('course')
const matchesById = catalogue.filter(d=>d.id===noteParams.get('topic'))
const noteCourse = noteCourses.includes(requestedCourse) ? requestedCourse :
  (!requestedCourse && matchesById.length===1 ? matchesById[0].course : 'alevel')
const decks = catalogue.filter(d=>d.course===noteCourse && d.slides.length)
function slidePath(d,i){
 return 'resources/'+d.course+'/'+d.topic+'/'+d.id+'/'+String(i+1).padStart(2,'0')+'.webp'+(d.course==='alevel' && d.id==='memory-allocation' && i>=2 && i<=6?'?v=2':'')
}
function deckLink(d,i=0){
 // Preserve original A Level bookmarks.
 return 'viewer.html?'+(d.course==='alevel'?'':'course='+d.course+'&')+'topic='+encodeURIComponent(d.id)+'&slide='+(i+1)
}
