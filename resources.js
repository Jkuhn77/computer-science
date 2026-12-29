// Add entries inside the catalogue. Keep each id unique within its course.
// Images go in resources/<course>/<topic>/<id>/01.webp, 02.webp and so on.
// Example entry (remove the // and add a folder before using)
// {course:'gcse',topic:'1.1',id:'binary',title:'Binary numbers',description:'Convert binary values.',slides:[['Place value'],['Conversions']]},
// For KS3 use course:'ks3' and a topic such as 'python'.
// Each slide can also include a correction as a second string.
const catalogue = [
 {course:'alevel',id:'memory-allocation',topic:'16.1',title:'Memory allocation',description:'Compare single allocation, paging and segmentation. Check the worked examples for fragmentation.',slides:[
 ['Single contiguous allocation'],
 ['Paging and page tables'],
 ['Segmentation and address translation','The 15 KB request exceeds the 7 KB available. Try 5 KB instead. The separate 3 KB and 4 KB gaps total 7 KB, but neither can hold 5 KB.'],
 ['External fragmentation','One 3 KB gap cannot hold 4 KB even after compaction. To demonstrate fragmentation, add a separate 2 KB gap. Now 5 KB is free, but neither gap holds 4 KB.'],
 ['Internal and external fragmentation','The right diagram totals 10 KB free. Adjacent gaps of 3 KB and 4 KB can merge into 7 KB. An 8 KB request fails despite 10 KB free.'],
 ['Check the segment addresses','The ranges overlap. Use bases 1,000, 8,000 and 20,000 instead. Segment 1 with offset 2,500 then gives physical address 10,500.'],
 ['Check the free blocks','Adjacent free blocks of 3 KB and 4 KB form a 7 KB gap, so 5 KB fits. For a valid example, separate all three gaps with allocated segments.']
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
 return 'resources/'+d.course+'/'+d.topic+'/'+d.id+'/'+String(i+1).padStart(2,'0')+'.webp'
}
function deckLink(d,i=0){
 // Preserve original A Level bookmarks.
 return 'viewer.html?'+(d.course==='alevel'?'':'course='+d.course+'&')+'topic='+encodeURIComponent(d.id)+'&slide='+(i+1)
}
