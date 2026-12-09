/* Download endpoint hosts full-size files outside this static directory, checks
 * its own clock and the complete [start, start+24h) interval, returns 404/410
 * outside the window, and sends attachment headers with private/no-store.
 * For a private local review, point endpoint at the private server, not a public image URL. */
window.WINTER_DOORS = Object.freeze({
  artwork: {
    "01": { title:"唐傘小僧", endedBoard:3, archived:true },
    "02": { title:"猫又", endedBoard:4, archived:true },
    "03": { title:"温泉", activeBoard:5, saveBoard:6, endedBoard:9,
      startsAt:"2026-12-03T12:30:00+09:00",
      endpoint:""
    },
    "04": {title:"Keeping Warm",activeBoard:13,saveBoard:14,endedBoard:15,startsAt:"2026-12-04T12:30:00+09:00",endpoint:""}
    ,"05": {title:"Ōmukade",activeBoard:20,saveBoard:21,endedBoard:22,startsAt:"2026-12-05T12:30:00+09:00",endpoint:""}
    ,"06":{title:"Kiritanpo",activeBoard:27,saveBoard:28,endedBoard:29,startsAt:"2026-12-06T12:30:00+09:00",endpoint:""}
    ,"07":{title:"Protect",activeBoard:34,saveBoard:35,endedBoard:36,startsAt:"2026-12-07T12:30:00+09:00",endpoint:""}
    ,"08":{title:"Yuki-onna",activeBoard:41,saveBoard:42,endedBoard:43,startsAt:"2026-12-08T12:20:00+09:00",endpoint:""}
    ,"09":{title:"An Unexpected Meeting",activeBoard:48,saveBoard:49,endedBoard:50,startsAt:"2026-12-09T03:19:36+00:00",endpoint:"https://tmp0.cc/api/v1/signed/download/RpmsoLK5Qcwo?sig=ap039HSrE0G-lr6o5lOh7jDDC01fK-kIlCLELpjcL3c&exp=1796872791&nonce=tEeoLxnpLdjN9RcLeITJ7Q"}
  },
  frontDay:"09",
  /* Optional variant for an access-controlled QA build; do not set on production. */
  previewTimestamp:null
});
