function Page1() {
    return (
        <div className="container-fluid">
            <div className="row">
               <div className="col-6">Left</div> 
               <div className="col-6">Right</div> 

               <div className="col-4">A</div>
               <div className="col-4">B</div>
               <div className="col-4">C</div>

               <div className="col-3">1</div>
               <div className="col-3">2</div>
               <div className="col-3">3</div>
               <div className="col-3">4</div>

               <div className="card col-4">
                    <img className="card-img-top" 
                        src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQn2nmWoa-66Yo5xylQwIiAxtvMrK2pB2l4CA&s'
                        alt='card image'
                    />
                    <div className='card-body'>
                        <h5 className="card-title">Card Title</h5>
                        <p className="card-text">testtesttest</p>
                        <button className="btn btn-primary">Go Go</button>
                    </div>
               </div>
               
               <div className="card col-4">
                    <div className="card-body">
                        This is some text
                    </div>
               </div>

            </div>
        </div>
    )
}

export default Page1;